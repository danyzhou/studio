import type { Review } from '@/types';
import StarRating from './star-rating';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ReviewCardProps {
  review: Review;
}

const ReviewCard = ({ review }: ReviewCardProps) => {
  return (
    <Card className="mb-4 shadow-sm">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <CardTitle className="text-md font-semibold font-body">{review.author}</CardTitle>
          <StarRating rating={review.rating} size={16} />
        </div>
        <p className="text-xs text-muted-foreground">{new Date(review.date).toLocaleDateString()}</p>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-foreground">{review.comment}</p>
      </CardContent>
    </Card>
  );
};

export default ReviewCard;
