import React from 'react';
import { MenuItem } from '../types';
import * as Icons from 'lucide-react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';  // ✅ Import useNavigate for routing

interface SidebarProps {
  items: MenuItem[];
  activeItem: string;
  expandedMenus: string[];
  onToggleMenu: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  items,
  activeItem,
  expandedMenus,
  onToggleMenu
}) => {
  const navigate = useNavigate();  // ✅ React Router navigation function

  return (
    <div className="w-64 bg-neutral-900 min-h-screen p-4">
      <div className="mb-8">
        <h1 className="text-white text-2xl font-bold">College Admin</h1>
      </div>
      <nav className="space-y-2">
        {items.map((item) => {
          const IconComponent = Icons[item.icon as keyof typeof Icons];
          const isExpanded = expandedMenus.includes(item.id);
          const hasSubItems = item.subItems && item.subItems.length > 0;

          return (
            <div key={item.id} className="space-y-1">
              <button
                onClick={() => {
                  if (hasSubItems) {
                    onToggleMenu(item.id);
                  } else {
                    navigate(item.path || "/");  // ✅ Navigate on item click
                  }
                }}
                className={`w-full text-left p-3 rounded-lg flex items-center justify-between ${
                  activeItem === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                <div className="flex items-center">
                  {IconComponent && <IconComponent className="w-5 h-5 mr-3" />}
                  {item.title}
                </div>
                {hasSubItems && (
                  <div className="text-gray-400">
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </div>
                )}
              </button>
              
              {hasSubItems && isExpanded && (
                <div className="ml-6 space-y-1">
                  {item.subItems.map((subItem) => (
                    <button
                      key={subItem.id}
                      onClick={() => navigate(subItem.path || "/")}  // ✅ Navigate on submenu click
                      className={`w-full text-left p-2 rounded-lg ${
                        activeItem === subItem.id
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-400 hover:bg-gray-800'
                      }`}
                    >
                      {subItem.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );
}

export default Sidebar;
