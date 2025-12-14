import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { CheckCircle, Download, FileText, Star } from 'lucide-react';

export const Members: React.FC = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="bg-white min-h-screen py-12 px-4 sm:px-6 lg:px-8">
       <div className="max-w-6xl mx-auto">
         <div className="bg-indigo-600 rounded-3xl p-8 sm:p-12 text-white shadow-2xl mb-12 relative overflow-hidden">
            <div className="relative z-10">
                <h1 className="text-3xl sm:text-5xl font-extrabold mb-4">Welcome back, {user?.name}!</h1>
                <p className="text-indigo-100 text-lg max-w-2xl">
                    You have access to Premium Member content. Pick up where you left off or explore new exclusive materials.
                </p>
            </div>
            <div className="absolute right-0 top-0 h-full w-full opacity-10 pointer-events-none">
                <Star className="absolute top-10 right-10 w-32 h-32" />
                <Star className="absolute bottom-10 right-40 w-16 h-16" />
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <CheckCircle className="text-green-500 mr-3" />
                    My Progress
                </h2>
                <div className="space-y-6">
                    <div>
                        <div className="flex justify-between mb-2">
                            <span className="font-medium text-gray-700">React Advanced Patterns</span>
                            <span className="text-sm text-gray-500">75%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className="bg-indigo-600 h-2.5 rounded-full" style={{ width: '75%' }}></div>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between mb-2">
                            <span className="font-medium text-gray-700">UI Design Fundamentals</span>
                            <span className="text-sm text-gray-500">30%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className="bg-green-500 h-2.5 rounded-full" style={{ width: '30%' }}></div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <FileText className="text-indigo-500 mr-3" />
                    Recent Resources
                </h2>
                <ul className="space-y-4">
                    <li className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-gray-700 font-medium">React 18 Cheatsheet.pdf</span>
                        <button className="text-indigo-600 hover:text-indigo-800">
                            <Download size={20} />
                        </button>
                    </li>
                    <li className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Design System Assets.zip</span>
                        <button className="text-indigo-600 hover:text-indigo-800">
                            <Download size={20} />
                        </button>
                    </li>
                    <li className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-gray-700 font-medium">Python Algo Workbook.ipynb</span>
                        <button className="text-indigo-600 hover:text-indigo-800">
                            <Download size={20} />
                        </button>
                    </li>
                </ul>
            </div>
         </div>
       </div>
    </div>
  );
};