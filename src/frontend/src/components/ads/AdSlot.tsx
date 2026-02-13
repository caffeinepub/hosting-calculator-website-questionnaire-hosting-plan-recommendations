import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface AdSlotProps {
  className?: string;
  size?: 'small' | 'medium' | 'large';
  label?: string;
}

export function AdSlot({ className = '', size = 'medium', label = 'Ad space' }: AdSlotProps) {
  const sizeClasses = {
    small: 'h-24 md:h-32',
    medium: 'h-40 md:h-48',
    large: 'h-48 md:h-64'
  };

  return (
    <Card className={`${sizeClasses[size]} ${className} flex items-center justify-center bg-muted/30 border-dashed border-2 border-muted-foreground/20`}>
      <div className="text-center space-y-2">
        <Badge variant="outline" className="text-xs text-muted-foreground">
          {label}
        </Badge>
        <p className="text-xs text-muted-foreground/60 px-4">
          Advertisement placeholder
        </p>
      </div>
    </Card>
  );
}
