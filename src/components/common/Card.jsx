export default function Card({ children, className = '', as: Tag = 'section' }) {
  return <Tag className={`surface-card ${className}`.trim()}>{children}</Tag>;
}
