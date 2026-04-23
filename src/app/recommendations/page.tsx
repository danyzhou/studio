import RecommendationForm from './recommendation-form';

export default function RecommendationsPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <header className="text-center">
        <h1 className="font-headline text-5xl font-bold mb-4">Encuentra tu Aroma Perfecto</h1>
        <p className="text-lg text-muted-foreground">
          Deja que nuestro asistente de IA te ayude a descubrir perfumes adaptados a tus preferencias únicas.
        </p>
      </header>
      <RecommendationForm />
    </div>
  );
}