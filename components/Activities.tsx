import React from 'react';
import { Anchor, Flame, Music, Waves, Gamepad2, Mic2 } from 'lucide-react';

const activities = [
  { icon: Gamepad2, title: "Games", desc: "Outdoor games and activities", status: "Included in package", color: "text-purple-500", bg: "bg-purple-50" },
  { icon: Flame, title: "BBQ", desc: "Delicious BBQ dinner under the stars", status: "Included in package", color: "text-orange-500", bg: "bg-orange-50" },
  { icon: Flame, title: "Bonfire", desc: "Cozy bonfire with music and stories", status: "Included in package", color: "text-red-500", bg: "bg-red-50" },
  { icon: Mic2, title: "DJ & Live Music", desc: "Live music post-dinner", status: "Included in package", color: "text-pink-500", bg: "bg-pink-50" },
  { icon: Anchor, title: "Boating", desc: "Enjoy peaceful boat rides on the lake", status: "Extra charges apply", color: "text-blue-500", bg: "bg-blue-50" },
  { icon: Waves, title: "Kayaking", desc: "Adventure kayaking experience", status: "Extra charges apply", color: "text-teal-500", bg: "bg-teal-50" },

];

const Activities: React.FC = () => {
  return (
    <section id="activities" className="py-20 bg-gray-50 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">Activities & Services</h2>
          <p className="text-gray-600">Experience the best of lakeside adventure</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
              <div className={`w-20 h-20 rounded-full ${activity.bg} flex items-center justify-center mb-6`}>
                <activity.icon className={`w-10 h-10 ${activity.color}`} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{activity.title}</h3>
              <p className="text-gray-500 mb-4 text-sm">{activity.desc}</p>
              <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                activity.status.includes('Included') 
                  ? 'bg-green-100 text-green-700' 
                  : activity.status.includes('Extra') 
                    ? 'bg-orange-100 text-orange-700'
                    : 'bg-yellow-100 text-yellow-700'
              }`}>
                {activity.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Activities;