import type { NextFunction, Request, Response } from "express";

import { User } from "./auth.model";
import jwt from "jsonwebtoken";
import { Env } from "../../config/env.config";
import { loginSchema, registerSchema } from "../../utils/validation";

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const validation = registerSchema.safeParse(req.body);

    if (!validation.success) {
      console.log(validation.error.issues);
      return res.status(400).json({
        message: "Validation failed",
        success: false,
        error: validation.error.issues.map((err) => err.message),
      });
    }

    const { name, email, password, phoneNo } = validation.data;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        message: "Email allready exists",
        success: false,
      });
    }

    const user = await User.create({
      name,
      email,
      password,
      phoneNo,
    });

    const payload = {
      id: user._id,
      email: user.email,
      role: user.role,
    };

    const token = jwt.sign(payload, Env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.cookie("accessToken", token, {
      httpOnly: true,
      secure: Env.NODE_ENV === "production",
      sameSite: Env.NODE_ENV === "production" ? "none" : "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(201).json({
      message: "User registered successfully",
      success: true,
      data: {
        user,
        token,
      },
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const validation = loginSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        message: "Validation failed",
        success: false,
        error: validation.error.issues.map((err) => err.message),
      });
    }

    const { email, password } = validation.data;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        message: "Invalid credentials",
        success: false,
      });
    }

    const isPasswordMatch = await user.comparePassword(password);
    if (!isPasswordMatch) {
      return res.status(404).json({
        message: "Invalid credentials",
        success: false,
      });
    }

    const payload = {
      id: user._id,
      email: user.email,
      role: user.role,
    };

    const token = jwt.sign(payload, Env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.cookie("accessToken", token, {
      httpOnly: true,
      secure: Env.NODE_ENV === "production",
      sameSite: Env.NODE_ENV === "production" ? "none" : "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: "Login successful",
      success: true,
      data: {
        user,
        token,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

export const logout = (_req: Request, res: Response) => {
  try {
    res.clearCookie("accessToken");

    return res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
