// import { app } from "../config/firebase.js";
// import { getAuth } from "firebase-admin/auth";
// import User from "../models/user.model.js";
// import crypto from "crypto";
// import redis from "../../../shared/redis/redis.js";

// // login api
// export const login = async (req, res) => {
//   try {
//     const { token } = req.body;
//     if (!token) {
//       return res.status(400).json({ message: "Token is required" });
//     }

//     const decodedToken = await getAuth(app).verifyIdToken(token);
//     let user = await User.findOne({ firebaseUid: decodedToken.uid });

//     if (!user) {
//       user = await User.create({
//         firebaseUid: decodedToken.uid,
//         name:
//           decodedToken.name ||
//           decodedToken.email?.split("@")[0] ||
//           "Google User",
//         email: decodedToken.email,
//         avatar: decodedToken.picture || undefined,
//       });
//     }

//     const sessionId = crypto.randomUUID();
//     await redis.set(
//       `session-${sessionId}`,
//       JSON.stringify({
//         name: user.name,
//         _id: user._id,
//         email: user.email,
//         avatar: user.avatar,
//       }),
//       "EX",
//       60 * 60 * 24 * 7
//     );

//     res.cookie("session", sessionId, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
//       maxAge: 1000 * 60 * 60 * 24 * 7,
//     });

//     return res.status(200).json(user);
//   } catch (error) {
//     console.error("Login Error:", error);
//     return res.status(500).json({
//       message: "Something went wrong",
//       error: error.message,
//     });
//   }
// };


// // logout user
// export const logout = async (req, res) => {
//     try {
//         // Get session ID from cookie
//         const sessionId = req.cookies?.session;

//         if (!sessionId) {
//             res.clearCookie("session", { path: "/" });

//             return res.status(200).json({
//                 success: true,
//                 message: "Already logged out"
//             });
//         }

//         // Delete session from Redis
//         await redis.del(`session-${sessionId}`);

//         // Clear session cookie
//         res.clearCookie("session", {
//             httpOnly: true,
//             secure: process.env.NODE_ENV === "production",
//             sameSite: "strict",
//             path: "/"
//         });

//         return res.status(200).json({
//             success: true,
//             message: "Logout successful"
//         });

//     } catch (error) {
//         console.error("Logout Error:", error);

//         return res.status(500).json({
//             success: false,
//             message: "Something went wrong during logout"
//         });
//     }
// };
import { app } from "../config/firebase.js";
import { getAuth } from "firebase-admin/auth";
import User from "../models/user.model.js";
import crypto from "crypto";
import redis from "../../../shared/redis/redis.js";

const getSessionCookieOptions = () => {
  const isProd = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    path: "/",
  };
};

// login api
export const login = async (req, res) => {
  try {
    const { token } = req.body;
    if (!token) {
      return res.status(400).json({ message: "Token is required" });
    }

    const decodedToken = await getAuth(app).verifyIdToken(token);
    let user = await User.findOne({ firebaseUid: decodedToken.uid });

    if (!user) {
      user = await User.create({
        firebaseUid: decodedToken.uid,
        name:
          decodedToken.name ||
          decodedToken.email?.split("@")[0] ||
          "Google User",
        email: decodedToken.email,
        avatar: decodedToken.picture || undefined,
      });
    }

    const sessionId = crypto.randomUUID();
    await redis.set(
      `session-${sessionId}`,
      JSON.stringify({
        name: user.name,
        _id: user._id,
        email: user.email,
        avatar: user.avatar,
      }),
      "EX",
      60 * 60 * 24 * 7
    );

    res.cookie("session", sessionId, {
      ...getSessionCookieOptions(),
      maxAge: 1000 * 60 * 60 * 24 * 7,
    });

    return res.status(200).json(user);
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({
      message: "Something went wrong",
      error: error.message,
    });
  }
};

// logout user
export const logout = async (req, res) => {
  try {
    const sessionId = req.cookies?.session;
    const cookieOptions = getSessionCookieOptions();

    if (!sessionId) {
      res.clearCookie("session", cookieOptions);

      return res.status(200).json({
        success: true,
        message: "Already logged out",
      });
    }

    await redis.del(`session-${sessionId}`);
    res.clearCookie("session", cookieOptions);

    return res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  } catch (error) {
    console.error("Logout Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong during logout",
    });
  }
};