import { ExternalLink } from 'lucide-react';

const AppLinks = ({ currentApp = 'countries' }) => {
  const apps = [
    {
      id: 'prefectures',
      name: '都道府県マスター',
      url: 'https://prefecture-master.vercel.app/',
      emoji: '🗾',
      description: '日本の47都道府県を学習'
    },
    {
      id: 'countries',
      name: '世界の国々マスター',
      url: 'https://world-flags-master.vercel.app/',
      emoji: '🌍',
      description: '世界の国々と国旗を学習'
    },
    {
      id: 'busho',
      name: '戦国武将マスター',
      url: 'https://sengoku-busho-master-app.vercel.app/',
      emoji: '⚔️',
      description: '戦国武将と歴史を学習'
    }
  ];

  const otherApps = apps.filter(app => app.id !== currentApp);

  return (
    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
        📚 他のマスターシリーズ
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {otherApps.map(app => (
          <a
            key={app.id}
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-lg p-4 hover:shadow-lg transition-all border-2 border-transparent hover:border-blue-300"
          >
            <div className="flex items-start gap-3">
              <div className="text-3xl">{app.emoji}</div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-900 mb-1 flex items-center gap-2">
                  {app.name}
                  <ExternalLink size={16} className="text-gray-400" />
                </h4>
                <p className="text-sm text-gray-600">{app.description}</p>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default AppLinks;
