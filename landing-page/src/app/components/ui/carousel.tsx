import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './button';

interface CarouselNavProps {
  onPrev?: () => void;
  onNext?: () => void;
  disablePrev?: boolean;
  disableNext?: boolean;
}

export function CarouselNav({
  onPrev,
  onNext,
  disablePrev = false,
  disableNext = false,
}: CarouselNavProps) {
  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline-muted"
        shape="circle"
        size="sm"
        onClick={onPrev}
        disabled={disablePrev}
        aria-label="Previous"
      >
        <ChevronLeft className="h-5 w-5" />
      </Button>
      <Button
        variant="filled"
        shape="circle"
        size="sm"
        onClick={onNext}
        disabled={disableNext}
        aria-label="Next"
      >
        <ChevronRight className="h-5 w-5" />
      </Button>
    </div>
  );
}
