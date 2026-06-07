import { useNavigate } from 'react-router-dom';

const categories = [
  { name: 'Mashuka', icon: '🛏️', emoji: '✨' },
  { name: 'Duveti', icon: '🛌', emoji: '🔥' },
  { name: 'Racks', icon: '🗄️', emoji: '📦' },
  { name: 'Blender', icon: '🥤', emoji: '⚡' },
  { name: 'Maduveti', icon: '🪞', emoji: '💎' },
  { name: 'Visu', icon: '🔪', emoji: '⭐' },
  { name: 'Mapazia', icon: '🪟', emoji: '🌈' },
  { name: 'Storage', icon: '📦', emoji: '🎯' },
];

export default function CategoryScroll() {
  const navigate = useNavigate();

  const handleCategoryClick = (categoryName) => {
    navigate(`/products?category=${categoryName}`);
  };

  return (
    <div className="categories-scroll">
      {categories.map(cat => (
        <div key={cat.name} className="cat-item" onClick={() => handleCategoryClick(cat.name)}>
          <div className="cat-icon">
            <span>{cat.icon}</span>
            <span className="cat-emoji">{cat.emoji}</span>
          </div>
          <span className="cat-name">{cat.name}</span>
        </div>
      ))}
    </div>
  );
}