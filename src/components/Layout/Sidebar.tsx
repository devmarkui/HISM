import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Activity,
  Home,
  Users,
  Calendar,
  Stethoscope,
  TestTube,
  Pill,
  DollarSign,
  Bed,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { User } from '../../App';
import { getAccessibleModules } from '../../config/permissions';

interface SidebarProps {
  user: User;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

const iconMap: Record<string, React.ElementType> = {
  Users,
  Calendar,
  Stethoscope,
  TestTube,
  Pill,
  DollarSign,
  Bed,
  Settings,
};

export default function Sidebar({ user, collapsed, onToggleCollapse }: SidebarProps) {
  const location = useLocation();
  const accessibleModules = getAccessibleModules(user.role);

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 80 : 280 }}
      transition={{ duration: 0.2, ease: 'easeInOut' }}
      className="bg-white border-r border-gray-200 flex flex-col relative shadow-sm"
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-center border-b border-gray-200">
        <motion.div
          initial={false}
          animate={{ scale: collapsed ? 0.8 : 1 }}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <Activity className="w-6 h-6 text-white" />
          </div>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="font-semibold text-gray-900"
            >
              HIMS
            </motion.span>
          )}
        </motion.div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2">
        <div className="space-y-1">
          {/* Dashboard */}
          <Link to="/">
            <motion.div
              whileHover={{ x: collapsed ? 0 : 4 }}
              className={`
                flex items-center gap-3 px-3 py-3 rounded-lg transition-all
                ${location.pathname === '/'
                  ? 'bg-blue-50 text-blue-700' 
                  : 'text-gray-700 hover:bg-gray-100'
                }
                ${collapsed ? 'justify-center' : ''}
              `}
            >
              <Home className={`w-5 h-5 flex-shrink-0 ${location.pathname === '/' ? 'text-blue-700' : 'text-gray-500'}`} />
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.05 }}
                  className="font-medium"
                >
                  Dashboard
                </motion.span>
              )}
            </motion.div>
          </Link>

          {/* Module Separator */}
          {!collapsed && (
            <div className="px-3 py-2">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Modules
              </p>
            </div>
          )}

          {/* Dynamic Modules */}
          {accessibleModules.map((module) => {
            const Icon = iconMap[module.icon] || Users;
            const isActive = location.pathname.startsWith(module.path);

            return (
              <Link key={module.id} to={module.path}>
                <motion.div
                  whileHover={{ x: collapsed ? 0 : 4 }}
                  className={`
                    flex items-center gap-3 px-3 py-3 rounded-lg transition-all
                    ${isActive 
                      ? 'bg-blue-50 text-blue-700' 
                      : 'text-gray-700 hover:bg-gray-100'
                    }
                    ${collapsed ? 'justify-center' : ''}
                  `}
                  title={collapsed ? module.name : undefined}
                >
                  <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-blue-700' : 'text-gray-500'}`} />
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.05 }}
                      className="font-medium"
                    >
                      {module.name}
                    </motion.span>
                  )}
                </motion.div>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Role Badge */}
      {!collapsed && (
        <div className="p-4 border-t border-gray-200">
          <div className="px-3 py-2 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-600">Current Role</p>
            <p className="text-sm font-semibold text-gray-900 capitalize">{user.role}</p>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <motion.button
        onClick={onToggleCollapse}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="absolute -right-3 top-20 w-6 h-6 bg-white border border-gray-300 rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow"
      >
        {collapsed ? (
          <ChevronRight className="w-4 h-4 text-gray-600" />
        ) : (
          <ChevronLeft className="w-4 h-4 text-gray-600" />
        )}
      </motion.button>
    </motion.aside>
  );
}
