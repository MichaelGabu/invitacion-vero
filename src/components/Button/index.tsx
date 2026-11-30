import Icon, { type IconName } from '../Icons'

interface ButtonProps {
    label: string; icon?: IconName; color?: string; type?: string; className?: string; onClick: () => void;
}
export default function Button({ label, icon, color = 'default', type = 'default', className = '', onClick }: ButtonProps) {
    return <button type="button" className={`button button--color-${color} button--type-${type} ${className}`} onClick={onClick}>
        {icon && <Icon name={icon} size={20} />}
        <span className="button__text">{label}</span>
    </button>
}
import './button.css';
