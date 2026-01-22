import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { AuthRequest } from '../types';

const authService = new AuthService();

export class AuthController {
  // async register(req: Request, res: Response): Promise<void> {
  //   try {
  //     const result = await authService.register(req.body);
  //     res.status(201).json(result);
  //   } catch (error: any) {
  //     if (error.message === 'User with this email already exists') {
  //       res.status(409).json({ error: error.message });
  //     } else {
  //       res.status(500).json({ error: 'Registration failed' });
  //     }
  //   }
  // }


  async register(req: Request, res: Response): Promise<void> {
    try {
      const result = await authService.register(req.body);
  
      res.cookie('refreshToken', result.refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: 'none',
      });
  
      res.status(201).json({
        accessToken: result.accessToken,
        user: result.user,
      });
    } catch (error: any) {
      if (error.message === 'User with this email already exists') {
        res.status(409).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Registration failed' });
      }
    }
  }
  
  // async login(req: Request, res: Response): Promise<void> {
  //   try {
  //     const result = await authService.login(req.body);
  //     res.status(200).json(result);
  //   } catch (error: any) {
  //     if (error.message === 'Invalid credentials') {
  //       res.status(401).json({ error: error.message });
  //     } else {
  //       res.status(500).json({ error: 'Login failed' });
  //     }
  //   }
  // }


  async login(req: Request, res: Response): Promise<void> {
    try {
      const result = await authService.login(req.body);
  
      res.cookie('refreshToken', result.refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: 'none',
      });
  
      res.status(200).json({
        accessToken: result.accessToken,
        user: result.user,
      });
    } catch (error: any) {
      if (error.message === 'Invalid credentials') {
        res.status(401).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Login failed' });
      }
    }
  }
  

  // async refresh(req: Request, res: Response): Promise<void> {
  //   try {
  //     const { refreshToken } = req.body;

  //     if (!refreshToken) {
  //       res.status(400).json({ error: 'Refresh token required' });
  //       return;
  //     }

  //     const result = await authService.refreshToken(refreshToken);
  //     res.status(200).json(result);
  //   } catch (error) {
  //     res.status(401).json({ error: 'Invalid refresh token' });
  //   }
  // }


  async refresh(req: Request, res: Response): Promise<void> {
    try {
      const refreshToken = req.cookies.refreshToken;
  
      if (!refreshToken) {
        res.status(401).json({ error: 'Refresh token missing' });
        return;
      }
  
      const result = await authService.refreshToken(refreshToken);
  
      res.cookie('refreshToken', result.refreshToken, {
        httpOnly: true,
        // secure: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'none',
      });
  
      res.status(200).json({
        accessToken: result.accessToken,
      });
    } catch (error) {
      res.status(401).json({ error: 'Invalid refresh token' });
    }
  }
  

  async logout(req: AuthRequest, res: Response): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }

      await authService.logout(req.user.id);
      res.status(200).json({ message: 'Logged out successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Logout failed' });
    }
  }
}