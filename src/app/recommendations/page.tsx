import RecommendationForm from './recommendation-form';

export default function RecommendationsPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <header className="text-center">
        <h1 className="font-headline text-5xl font-bold mb-4">Find Your Perfect Scent</h1>
        <p className="text-lg text-muted-foreground">
          Let our AI assistant help you discover perfumes tailored to your unique preferences.
        </p>
      </header>
      <RecommendationForm />
    </div>
  );
}
