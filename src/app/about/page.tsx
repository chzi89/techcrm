import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Bot, MessageCircle, ShieldCheck, UsersRound } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('About');
  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function AboutPage() {
  const t = await getTranslations('About');
  const features = t.raw('features') as string[];

  return (
    <main className="mx-auto w-full max-w-4xl space-y-6 p-4 sm:p-6 lg:p-8">
      <header className="border-border bg-card rounded-xl border p-6 sm:p-8">
        <p className="text-primary text-sm font-semibold">TechPlus CRM</p>
        <h1 className="text-foreground mt-2 text-3xl font-semibold tracking-tight">
          {t('title')}
        </h1>
        <p className="text-muted-foreground mt-3 max-w-2xl">
          {t('description')}
        </p>
        <p className="text-muted-foreground mt-5 text-sm">
          {t('ownerLabel')}:{' '}
          <span className="text-foreground font-medium">{t('ownerName')}</span>
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UsersRound className="text-primary size-5" />
            {t('missionTitle')}
          </CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground text-sm leading-6">
          {t('mission')}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="text-primary size-5" />
            {t('featuresTitle')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {features.map((feature) => (
              <li
                key={feature}
                className="text-muted-foreground flex gap-3 text-sm leading-6"
              >
                <Bot className="text-primary mt-1 size-4 shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="text-primary size-5" />
            {t('privacyTitle')}
          </CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground text-sm leading-6">
          {t('privacy')}
        </CardContent>
      </Card>
    </main>
  );
}
