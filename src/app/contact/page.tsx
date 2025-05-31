import ContactForm from '@/components/contact/contact-form';

export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <header className="text-center">
        <h1 className="font-headline text-5xl font-bold mb-4">Get In Touch</h1>
        <p className="text-lg text-muted-foreground">
          Have questions or feedback? We&apos;d love to hear from you.
        </p>
      </header>
      <ContactForm />
    </div>
  );
}
