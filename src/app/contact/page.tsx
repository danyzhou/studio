import ContactForm from '@/components/contact/contact-form';

export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <header className="text-center">
        <h1 className="font-headline text-5xl font-bold mb-4">Ponte en Contacto</h1>
        <p className="text-lg text-muted-foreground">
          ¿Tienes preguntas o comentarios? Nos encantaría escucharte.
        </p>
      </header>
      <ContactForm />
    </div>
  );
}