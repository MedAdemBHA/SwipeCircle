import { NextFunction, Request, Response } from "express";
import { User } from "../models/user.model";
import { Product } from "../models/product.model";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { name, email, password } = req.body;

  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
    })

    console.log(user)
    await user.save()

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || "", {
      expiresIn: "1d",
    });

    res.status(201).json({ user, token });
  } catch (error) {
    next(error);
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email })

    if (!user) {
      return res.status(400).json({ message: "Invalid email" }); 
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || "", {
      expiresIn: "1d",
    });

    res.status(201).json({ user, token });
  } catch (error) {
    next(error);
  }
};

export const getTopExchangers = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Get all products that are available for exchange
    const products = await Product.find({ availableForExchange: true })
      .populate('owner', 'name email avatar');

    // Count products per user
    interface UserCount {
      user: any;
      count: number;
    }
    
    const userCountMap = new Map<string, UserCount>();

    products.forEach((product: any) => {
      if (product.owner && product.owner._id) {
        const userId = product.owner._id.toString();
        
        if (userCountMap.has(userId)) {
          const existing = userCountMap.get(userId);
          if (existing) {
            existing.count++;
          }
        } else {
          userCountMap.set(userId, {
            user: product.owner,
            count: 1,
          });
        }
      }
    });

    // Convert to array and sort by count
    const topExchangers = Array.from(userCountMap.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 10)
      .map((item) => ({
        user: item.user,
        exchangeCount: item.count,
      }));

    res.status(200).json(topExchangers);
  } catch (error) {
    next(error);
  }
};
