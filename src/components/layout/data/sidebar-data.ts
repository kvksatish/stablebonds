import {
  Construction,
  Gauge,
  LayoutDashboard,
  Monitor,
  Bug,
  Search,
  FileX,
  HelpCircle,
  History,
  Lock,
  Bell,
  Brain,
  Newspaper,
  Palette,
  ServerOff,
  Settings,
  Wrench,
  UserCog,
  UserX,
  Users,
  MessagesSquare,
  ShieldCheck,
  AudioWaveform,
  Command,
  GalleryVerticalEnd,
} from 'lucide-react'
import { type SidebarData } from '../types'

export const sidebarData: SidebarData = {
  user: {
    name: '',
    email: '',
    avatar: '',
  },
  teams: [
    {
      name: 'Stable Bonds',
      logo: Command,
      plan: 'Agentic Investing',
    },
    {
      name: 'Corporate Bonds',
      logo: GalleryVerticalEnd,
      plan: 'Investment Grade',
    },
    {
      name: 'Government Bonds',
      logo: AudioWaveform,
      plan: 'Treasury & Sovereign',
    },
  ],
  navGroups: [
    {
      title: 'General',
      items: [
        {
          title: 'Portfolio Overview',
          url: '/',
          icon: LayoutDashboard,
        },
        {
          title: 'Bond Discovery',
          url: '/tasks',
          icon: Search,
        },
        {
          title: 'Agent Trades',
          url: '/agent-trades',
          icon: History,
        },
        {
          title: 'AI Strategies',
          url: '/apps',
          icon: Brain,
        },
        {
          title: 'News & Analysis',
          url: '/news',
          icon: Newspaper,
        },
        {
          title: 'AI Advisor',
          url: '/chats',
          badge: '3',
          icon: MessagesSquare,
        },
        {
          title: 'Investors',
          url: '/users',
          icon: Users,
        },
        {
          title: 'Agent Consumption',
          url: '/agent-consumption',
          icon: Gauge,
        },
      ],
    },
    {
      title: 'Trading',
      items: [
        {
          title: 'Auth',
          icon: ShieldCheck,
          items: [
            {
              title: 'Sign In',
              url: '/sign-in',
            },
            {
              title: 'Sign In (2 Col)',
              url: '/sign-in-2',
            },
            {
              title: 'Sign Up',
              url: '/sign-up',
            },
            {
              title: 'Forgot Password',
              url: '/forgot-password',
            },
            {
              title: 'OTP',
              url: '/otp',
            },
          ],
        },
        {
          title: 'Errors',
          icon: Bug,
          items: [
            {
              title: 'Unauthorized',
              url: '/errors/unauthorized',
              icon: Lock,
            },
            {
              title: 'Forbidden',
              url: '/errors/forbidden',
              icon: UserX,
            },
            {
              title: 'Not Found',
              url: '/errors/not-found',
              icon: FileX,
            },
            {
              title: 'Internal Server Error',
              url: '/errors/internal-server-error',
              icon: ServerOff,
            },
            {
              title: 'Maintenance Error',
              url: '/errors/maintenance-error',
              icon: Construction,
            },
          ],
        },
      ],
    },
    {
      title: 'Account',
      items: [
        {
          title: 'Settings',
          icon: Settings,
          items: [
            {
              title: 'Profile',
              url: '/settings',
              icon: UserCog,
            },
            {
              title: 'Account',
              url: '/settings/account',
              icon: Wrench,
            },
            {
              title: 'Appearance',
              url: '/settings/appearance',
              icon: Palette,
            },
            {
              title: 'Notifications',
              url: '/settings/notifications',
              icon: Bell,
            },
            {
              title: 'Display',
              url: '/settings/display',
              icon: Monitor,
            },
          ],
        },
        {
          title: 'Help Center',
          url: '/help-center',
          icon: HelpCircle,
        },
      ],
    },
  ],
}
