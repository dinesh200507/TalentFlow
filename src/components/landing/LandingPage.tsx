import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  CheckCircle,
  Users,
  Briefcase,
  Target,
  Zap,
  Star,
  ChevronRight
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';

interface LandingPageProps {
  onLogin?: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [animationStep, setAnimationStep] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationStep(1);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login process
    setTimeout(() => {
      setIsLoading(false);
      if (onLogin) {
        onLogin();
      } else {
        navigate('/');
      }
    }, 2000);
  };

  const handleSocialLogin = (provider: 'google' | 'linkedin') => {
    console.log(`Login with ${provider}`);
    // Implement social login logic here
  };

  const features = [
    { icon: Users, text: 'Smart Candidate Matching' },
    { icon: Briefcase, text: 'Streamlined Job Management' },
    { icon: Target, text: 'Data-Driven Insights' },
    { icon: Zap, text: 'Automated Workflows' }
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Gradient Background (70%) */}
      <div className="flex-1 relative overflow-hidden" style={{ flex: '0 0 70%' }}>
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500 via-accent-500 to-primary-700">
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-accent-400/20 to-transparent"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse-soft"></div>
        <div className="absolute bottom-32 right-32 w-24 h-24 bg-accent-300/20 rounded-full blur-lg animate-bounce-subtle"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/5 rounded-full blur-md animate-pulse-soft"></div>

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-center px-16 py-20">
          {/* Company Logo and Name */}
          <div className={`transform transition-all duration-1000 ${
            animationStep >= 0 ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            <div className="flex items-center mb-8">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mr-6 shadow-large">
                <span className="text-white font-bold text-2xl">T</span>
              </div>
              <h1 className="text-6xl font-bold text-white tracking-tight">
                TalentFlow
              </h1>
            </div>
          </div>

          {/* Tagline */}
          <div className={`transform transition-all duration-1000 delay-300 ${
            animationStep >= 1 ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            <h2 className="text-4xl font-semibold text-white/90 mb-6 leading-tight">
              Smarter Hiring,<br />
              <span className="text-accent-200">Faster Growth</span>
            </h2>
            <p className="text-xl text-white/80 mb-12 max-w-lg leading-relaxed">
              Transform your recruitment process with AI-powered candidate matching, 
              streamlined workflows, and data-driven insights that help you find the perfect fit.
            </p>
          </div>

          {/* Features List */}
          <div className={`transform transition-all duration-1000 delay-500 ${
            animationStep >= 2 ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            <div className="grid grid-cols-2 gap-4 mb-12">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                    <feature.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white/90 font-medium">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className={`transform transition-all duration-1000 delay-700 ${
            animationStep >= 3 ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            <div className="flex items-center space-x-4">
              <Button
                size="xl"
                className="bg-white text-primary-600 hover:bg-white/90 shadow-large hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                rightIcon={<ArrowRight className="w-5 h-5" />}
                onClick={() => navigate('/')}
              >
                Get Started Free
              </Button>
              <Button
                variant="outline"
                size="xl"
                className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm"
                rightIcon={<ChevronRight className="w-5 h-5" />}
              >
                Watch Demo
              </Button>
            </div>
          </div>

          {/* Social Proof */}
          <div className={`transform transition-all duration-1000 delay-900 ${
            animationStep >= 4 ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            <div className="mt-16 flex items-center space-x-8">
              <div className="flex items-center space-x-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-8 h-8 bg-white/20 rounded-full border-2 border-white/30"></div>
                  ))}
                </div>
                <span className="text-white/80 text-sm">Join 10,000+ companies</span>
              </div>
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-300 fill-current" />
                ))}
                <span className="text-white/80 text-sm ml-2">4.9/5 rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Card (30%) */}
      <div className="flex-1 flex items-center justify-center p-8 bg-gradient-to-br from-secondary-50 to-white" style={{ flex: '0 0 30%' }}>
        <div className={`w-full max-w-md transform transition-all duration-1000 delay-1000 ${
          animationStep >= 1 ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
        }`}>
          <Card className="shadow-large border-0 p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-secondary-900 mb-2">Welcome Back</h3>
              <p className="text-secondary-600">Sign in to your account to continue</p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-6">
              <Input
                label="Email Address"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                leftIcon={<Mail className="w-4 h-4" />}
                size="lg"
                required
              />

              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                leftIcon={<Lock className="w-4 h-4" />}
                rightIcon={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-secondary-400 hover:text-secondary-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                }
                size="lg"
                required
              />

              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input type="checkbox" className="w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500" />
                  <span className="ml-2 text-sm text-secondary-600">Remember me</span>
                </label>
                <Link to="/forgot-password" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                  Forgot password?
                </Link>
              </div>

              <Button
                type="submit"
                fullWidth
                size="lg"
                isLoading={isLoading}
                className="shadow-medium hover:shadow-large"
              >
                {isLoading ? 'Signing In...' : 'Sign In'}
              </Button>
            </form>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-secondary-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-secondary-500">Or continue with</span>
              </div>
            </div>

            {/* Social Login */}
            <div className="space-y-3">
              <Button
                variant="outline"
                fullWidth
                size="lg"
                onClick={() => handleSocialLogin('google')}
                leftIcon={
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                }
                className="hover:shadow-medium"
              >
                Continue with Google
              </Button>

              <Button
                variant="outline"
                fullWidth
                size="lg"
                onClick={() => handleSocialLogin('linkedin')}
                leftIcon={
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#0077B5">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                }
                className="hover:shadow-medium"
              >
                Continue with LinkedIn
              </Button>
            </div>

            {/* Footer */}
            <div className="mt-8 text-center">
              <p className="text-sm text-secondary-600">
                Don't have an account?{' '}
                <Link to="/signup" className="text-primary-600 hover:text-primary-700 font-medium">
                  Sign up for free
                </Link>
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
