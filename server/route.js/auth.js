import express from "express";
import session from "express-session";
import { google } from "googleapis";
import crypto from "crypto";

const router = express.Router();

// 1. Initialize OAuth2 client ONCE (moved outside routes)
let oauth2Client;

// Session middleware
router.use(
  session({
    secret: "aquickbrownfoxjumpsoverthelazydog.",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 } // 24 hours
  })
);

// 2. Redirect user to Google for authorization
router.get("/login", (req, res) => {
  oauth2Client = new google.auth.OAuth2(
  process.env.CLIENT_ID,
  process.env.CLIENT_SECRET,
  "http://localhost:5000/auth/callback"
);
  const state = crypto.randomBytes(16).toString("hex");
  req.session.state = state;

  const authUrl = oauth2Client.generateAuthUrl({
    access_type: "offline", // Gets refresh_token
    scope: ["https://www.googleapis.com/auth/youtube.force-ssl"],
    include_granted_scopes: true,
    state,
    prompt: "consent" // Forces consent screen to get refresh_token every time
  });

  res.redirect(authUrl);
});

// 3. Handle Google's OAuth2 callback
router.get("/callback", async (req, res) => {
  const { code, state } = req.query;

  // Validate state parameter (CSRF protection)
  if (state !== req.session.state) {
    return res.status(400).json({ error: "Invalid state parameter." });
  }

  try {
    // Exchange authorization code for tokens
    const { tokens } = await oauth2Client.getToken(code);
    oauth2Client.setCredentials(tokens);

    // Save tokens in session (or database for production)
    req.session.tokens = tokens;

    res.json({
      message: "Authorization successful! You can now post comments.",
      tokens: {
        access_token: tokens.access_token,
        expires_in: tokens.expiry_date,
        scope: tokens.scope
      }
    });
  } catch (error) {
    console.error("Error getting tokens:", error);
    res.status(500).json({ error: "Failed to get access token" });
  }
});

// 4. Check authentication status
router.get("/status", (req, res) => {
  if (req.session.tokens) {
    res.json({
      authenticated: true,
      scope: req.session.tokens.scope
    });
  } else {
    res.json({ authenticated: false });
  }
});

// 5. Post a comment to YouTube video
router.post("/comment", async (req, res) => {
  const { videoId, commentText } = req.body;

  if (!req.session.tokens) {
    return res.status(401).json({
      error: "Not authenticated. Please login first.",
      loginUrl: "/auth/login"
    });
  }

  if (!videoId || !commentText) {
    return res.status(400).json({
      error: "videoId and commentText are required"
    });
  }

  try {
    // Set credentials from session
    oauth2Client.setCredentials(req.session.tokens);

    // Create YouTube service
    const youtube = google.youtube({
      version: "v3",
      auth: oauth2Client
    });

    // Post comment
    const response = await youtube.commentThreads.insert({
      part: ["snippet"],
      requestBody: {
        snippet: {
          videoId: videoId,
          topLevelComment: {
            snippet: {
              textOriginal: commentText
            }
          }
        }
      }
    });

    res.json({
      success: true,
      message: "Comment posted successfully!",
      commentId: response.data.id
    });
  } catch (error) {
    console.error("Error posting comment:", error);
    
    // Handle token expiration
    if (error.code === 401) {
      delete req.session.tokens;
      return res.status(401).json({
        error: "Token expired. Please login again.",
        loginUrl: "/auth/login"
      });
    }

    res.status(500).json({
      error: "Failed to post comment",
      details: error.message
    });
  }
});

// 6. Logout endpoint
router.get("/logout", (req, res) => {
  req.session.destroy();
  res.json({ message: "Logged out successfully" });
});

export default router;
