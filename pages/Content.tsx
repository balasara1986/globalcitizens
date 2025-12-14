import React, { useState, useEffect } from 'react';
import { Topic, Tutorial } from '../types';
import { dbService } from '../services/db';
import { Loader2, Clock, BarChart } from 'lucide-react';

export const Content: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<Topic>(Topic.ALL);
  const [tutorials, setTutorials] = useState<Tutorial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      setLoading(true);
      try {
        const data = await dbService.getTutorials(selectedTopic);
        setTutorials(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, [selectedTopic]);

  const topics = Object.values(Topic);

  return (
    <div className="bg-white min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="border-b border-gray-200 pb-10 mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900">Explore Tutorials</h1>
            <p className="mt-2 text-lg text-gray-500">Deep dive into specific subjects.</p>
          </div>
          
          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {topics.map((topic) => (
              <button
                key={topic}
                onClick={() => setSelectedTopic(topic)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedTopic === topic
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-indigo-600 w-10 h-10" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tutorials.map((tutorial) => (
              <div key={tutorial.id} className="group flex flex-col bg-white rounded-xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={tutorial.thumbnail}
                    alt={tutorial.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-md text-xs font-bold text-gray-800 uppercase tracking-wide">
                    {tutorial.topic}
                  </div>
                </div>
                
                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                      {tutorial.title}
                    </h3>
                    
                    <div className="mt-4 flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1.5" />
                        {tutorial.duration}
                      </div>
                      <div className="flex items-center">
                        <BarChart className="w-4 h-4 mr-1.5" />
                        {tutorial.difficulty}
                      </div>
                    </div>
                  </div>

                  <button className="mt-6 w-full inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-indigo-700 bg-indigo-50 hover:bg-indigo-100 transition-colors">
                    Start Learning
                  </button>
                </div>
              </div>
            ))}
            
            {tutorials.length === 0 && (
               <div className="col-span-full text-center py-12 text-gray-500">
                 No tutorials found for this category.
               </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};