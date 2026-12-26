import { motion } from 'motion/react';
import { Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

export function ContactSection() {
  const contacts = [
    { label: 'Email', value: 'hamza.bouda@outlook.com', href: 'mailto:hamza.bouda@outlook.com', icon: Mail },
    { label: 'Téléphone', value: '+33 6 72 18 64 70', href: 'tel:+33672186470', icon: Phone },
    { label: 'LinkedIn', value: 'linkedin.com/in/hamza-bouda', href: 'https://www.linkedin.com/in/hamza-bouda', icon: Linkedin },
    { label: 'GitHub', value: 'github.com/hamza-bouda', href: 'https://github.com/hamza-bouda', icon: Github },
  ];

  return (
    <section id="contact" className="border-t border-border/50 py-14 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto max-w-4xl text-center">
          <Badge variant="outline" className="mb-4">05 — CONTACT</Badge>
          <h2 className="mb-5 text-4xl tracking-tight md:text-5xl">Construisons quelque chose d'utile.</h2>
          <p className="mx-auto mb-9 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Je recherche un stage PFE de 6 mois à partir de début mars 2027, en AI Engineering, Data Science, Data Engineering ou Business Intelligence. Un projet, une équipe ou une question ? Échangeons.
          </p>
          <Button asChild size="lg" className="mb-12">
            <a href="mailto:hamza.bouda@outlook.com"><Send className="mr-2 h-4 w-4" /> Envoyer un email</a>
          </Button>
        </motion.div>

        <div className="mx-auto grid max-w-5xl gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contacts.map((contact) => {
            const Icon = contact.icon;
            const external = contact.href.startsWith('http');
            return (
              <a key={contact.label} href={contact.href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
                <Card className="h-full transition-transform duration-300 hover:-translate-y-1">
                  <CardContent className="flex items-center gap-4 p-4 sm:block sm:p-5">
                    <Icon className="h-6 w-6 shrink-0 text-primary sm:mb-5" />
                    <div className="min-w-0">
                      <div className="text-sm text-muted-foreground">{contact.label}</div>
                      <div className="break-words text-sm sm:mt-1">{contact.value}</div>
                    </div>
                  </CardContent>
                </Card>
              </a>
            );
          })}
        </div>

        <div className="mt-10 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 text-primary" /> Calais, France
        </div>
      </div>
    </section>
  );
}
