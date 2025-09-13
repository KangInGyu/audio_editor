interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
  isActive: boolean;
  onClick: () => void;
}

export default function FeatureCard({ title, description, icon, isActive, onClick }: FeatureCardProps) {
  return (
    <div
      onClick={onClick}
      className={`cursor-pointer rounded-xl p-6 transition-all duration-200 ${
        isActive
          ? 'bg-blue-500 text-white shadow-lg scale-105'
          : 'bg-white text-gray-700 shadow-md hover:shadow-lg hover:scale-105'
      }`}
    >
      <div className="text-center">
        <div className="text-4xl mb-3">{icon}</div>
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className={`text-sm ${isActive ? 'text-blue-100' : 'text-gray-600'}`}>
          {description}
        </p>
      </div>
    </div>
  );
}