
import React, { useEffect, useState } from 'react';
import { Video } from '../types';
import { dbService } from '../services/db';
import { Loader2, Calendar, Tag, AlertCircle } from 'lucide-react';

export const Videos: React.FC = () => {
  const [latestVideo, setLatestVideo] = useState<Video | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const video = await dbService.getLatestVideo();
        setLatestVideo(video);
      } catch (error) {
        console.error("Failed to fetch latest video", error);
      } finally {
        setLoading(false);
      }
    };
    fetchVideo();
  }, []);

  const getEmbedUrl = (url: string) => {
    try {
      // Regex to handle standard urls (v=), short urls (youtu.be), and existing embed urls
      const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i;
      const match = url.match(regExp);
      const videoId = match ? match[1] : null;

      if (!videoId) return null;
      
      return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`;
    } catch (e) {
      console.error("Error parsing video URL", e);
      return null;
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Loader2 className="animate-spin text-indigo-600 w-12 h-12" />
      </div>
    );
  }

  if (!latestVideo) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[60vh] text-gray-500">
        <p className="text-xl">No videos available at the moment.</p>
        <p className="text-sm">Please check back later.</p>
      </div>
    );
  }

  const embedUrl = getEmbedUrl(latestVideo.url);

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">Latest Release</h1>
          <p className="mt-3 text-lg text-gray-500">
            Fresh from our content database
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Video Container (Responsive Aspect Ratio) */}
          <div className="relative pb-[56.25%] h-0 bg-black">
            {embedUrl ? (
              <iframe 
                className="absolute top-0 left-0 w-full h-full"
                src={embedUrl} 
                title={latestVideo.title} 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin" 
                allowFullScreen
              ></iframe>
            ) : (
              <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-white bg-gray-900">
                <div className="text-center p-4">
                  <AlertCircle className="mx-auto h-12 w-12 text-red-500 mb-2" />
                  <p>Video source unavailable</p>
                </div>
              </div>
            )}
          </div>

          <div className="p-8">
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center px-3 py-0.5 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800">
                <Tag size={14} className="mr-1" />
                {latestVideo.topic}
              </span>
              <span className="flex items-center text-gray-500 text-sm">
                <Calendar size={14} className="mr-1" />
                {new Date(latestVideo.date).toLocaleDateString()}
              </span>
            </div>
            
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{latestVideo.title}</h2>
            <p className="text-gray-600 leading-relaxed">
              {latestVideo.description}
            </p>

            <div className="mt-8 border-t border-gray-100 pt-6">
               <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">
                  About this session
               </h3>
               <p className="text-sm text-gray-500">
                  This video is part of our premium series. Log in to access the full archive and downloadable resources associated with this lecture.
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
