
import { useState, type FormEvent } from 'react';
import {
    MapPin,
    Mail,
    MessageCircle,
    Send,
    User,
    Phone,
    Calendar,
    Users,
    AlertCircle,
    Clock,
    Globe,
} from 'lucide-react';

import {
    business,
    contactImage,
    destinations,
    services,
} from '@/data/business';

import { useI18n } from '@/i18n/I18nContext';
import { buildWhatsAppUrl } from '@/utils/whatsapp';

interface FormState {
    fullName: string;
    email: string;
    phone: string;
    service: string;
    destination: string;
    travelDate: string;
    travelers: string;
    message: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

// Contact phone numbers
const contactPhones = [
    '+212 6 63 21 80 99',
    '+212 6 61 47 91 50',
];

const initial: FormState = {
    fullName: '',
    email: '',
    phone: '',
    service: '',
    destination: '',
    travelDate: '',
    travelers: '1',
    message: '',
};

export default function Contact() {
    const { t, lang } = useI18n();

    const [form, setForm] = useState<FormState>(initial);
    const [errors, setErrors] = useState<Errors>({});

    // Contact information
    const displayEmail = business.email || 'Ayoubqouad@gmail.com';

    const displayLocation =
        business.location || 'Marrakech, Morocco';

    // Form validation
    const validate = (): boolean => {
        const e: Errors = {};

        if (!form.fullName.trim()) {
            e.fullName = t('contact.required');
        }

        if (!form.email.trim()) {
            e.email = t('contact.required');
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
        ) {
            e.email = t('contact.invalidEmail');
        }

        if (!form.phone.trim()) {
            e.phone = t('contact.required');
        } else if (!/^[+\d\s()-]{6,}$/.test(form.phone)) {
            e.phone = t('contact.invalidPhone');
        }

        if (!form.service) {
            e.service = t('contact.required');
        }

        if (!form.message.trim()) {
            e.message = t('contact.required');
        }

        setErrors(e);

        return Object.keys(e).length === 0;
    };

    // Update form fields
    const update = (key: keyof FormState, value: string) => {
        setForm((f) => ({
            ...f,
            [key]: value,
        }));

        if (errors[key]) {
            setErrors((e) => ({
                ...e,
                [key]: undefined,
            }));
        }
    };

    // Submit form to WhatsApp
    const handleSubmit = (ev: FormEvent) => {
        ev.preventDefault();

        if (!validate()) return;

        const serviceLabel = t(`services.${form.service}`);

        const selectedDestination = destinations.find(
            (d) => d.id === form.destination
        );

        const destLabel = form.destination
            ? selectedDestination?.name[lang] ?? form.destination
            : '-';

        const message = [
            'Hello Ayoub (Atlas By Ayoub),',
            '',
            `Name: ${form.fullName}`,
            `Email: ${form.email}`,
            `Phone: ${form.phone}`,
            `Service: ${serviceLabel}`,
            `Destination: ${destLabel}`,
            `Travel Date: ${form.travelDate || '-'}`,
            `Travelers: ${form.travelers}`,
            '',
            `Message: ${form.message}`,
        ].join('\n');

        const url = buildWhatsAppUrl(message);

        if (url) {
            window.open(url, '_blank', 'noopener,noreferrer');
        }
    };

    // Input styling
    const fieldClass = (hasError?: string) =>
        `w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy placeholder:text-navy/40 transition-colors focus:outline-none focus:ring-2 focus:ring-gold/40 ${
            hasError
                ? 'border-red-400 focus:ring-red-200'
                : 'border-beige focus:border-gold'
        }`;

    return (
        <>
            {/* ================= HEADER ================= */}
            <section className="relative flex items-center justify-center overflow-hidden pt-32 pb-20">
                <div className="absolute inset-0">
                    <img
                        src={contactImage}
                        alt=""
                        aria-hidden="true"
                        className="h-full w-full object-cover"
                    />
                </div>

                <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/40 to-navy-dark" />

                <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            {t('nav.contact')}
          </span>

                    <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
                        {t('contact.title')}
                    </h1>

                    <p className="mt-4 text-base leading-relaxed text-white/70">
                        {t('contact.subtitle')}
                    </p>
                </div>
            </section>

            {/* ================= CONTACT SECTION ================= */}
            <section className="bg-ivory py-20 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">

                        {/* ================= LEFT CONTACT INFO ================= */}
                        <div className="relative isolate flex flex-col justify-between overflow-hidden rounded-2xl bg-navy-dark p-8 text-white shadow-lg sm:p-10 lg:col-span-5">

                            {/* Background Image */}
                            <img
                                src={contactImage}
                                alt=""
                                aria-hidden="true"
                                className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-45"
                            />

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-dark/90 via-navy-dark/40 to-navy-dark/25" />

                            <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  {t('contact.info')}
                </span>

                                {/* Host Profile */}
                                <div className="mt-4 flex items-center gap-4 rounded-xl border border-gold/25 bg-white/5 p-4 backdrop-blur-sm">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold font-display text-xl font-bold text-navy-dark shadow-md">
                                        A
                                    </div>

                                    <div>
                                        <h2 className="font-display text-xl font-semibold text-white">
                                            Ayoub
                                        </h2>

                                        <p className="text-xs text-gold">
                                            Atlas By Ayoub • Marrakech
                                        </p>
                                    </div>
                                </div>

                                {/* Contact Details */}
                                <ul className="mt-7 space-y-5 text-sm">

                                    {/* PHONE NUMBERS */}
                                    <li className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold backdrop-blur-sm">
                      <Phone className="h-4 w-4" />
                    </span>

                                        <div>
                                            <p className="font-medium text-white/95">
                                                {t('contact.phone')}
                                            </p>

                                            <div className="mt-1 space-y-2">
                                                {contactPhones.map((phone) => (
                                                    <a
                                                        key={phone}
                                                        href={`tel:${phone.replace(/[^0-9+]/g, '')}`}
                                                        dir="ltr"
                                                        className="block text-white/75 transition-colors hover:text-gold"
                                                    >
                                                        {phone}
                                                    </a>
                                                ))}
                                            </div>
                                        </div>
                                    </li>

                                    {/* WHATSAPP NUMBERS */}
                                    <li className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold backdrop-blur-sm">
                      <MessageCircle className="h-4 w-4" />
                    </span>

                                        <div>
                                            <p className="font-medium text-white/95">
                                                {t('contact.whatsappLabel')}
                                            </p>

                                            <div className="mt-1 space-y-2">
                                                {contactPhones.map((phone) => {
                                                    const whatsappNumber = phone.replace(
                                                        /[^0-9]/g,
                                                        ''
                                                    );

                                                    return (
                                                        <a
                                                            key={phone}
                                                            href={`https://wa.me/${whatsappNumber}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            dir="ltr"
                                                            className="block text-white/75 transition-colors hover:text-gold"
                                                        >
                                                            {phone}
                                                        </a>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </li>

                                    {/* EMAIL */}
                                    <li className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold backdrop-blur-sm">
                      <Mail className="h-4 w-4" />
                    </span>

                                        <div className="min-w-0">
                                            <p className="font-medium text-white/95">
                                                {t('contact.emailLabel')}
                                            </p>

                                            <a
                                                href={`mailto:${displayEmail}`}
                                                className="mt-0.5 block break-all text-white/75 transition-colors hover:text-gold"
                                            >
                                                {displayEmail}
                                            </a>
                                        </div>
                                    </li>

                                    {/* LOCATION */}
                                    <li className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold backdrop-blur-sm">
                      <MapPin className="h-4 w-4" />
                    </span>

                                        <div>
                                            <p className="font-medium text-white/95">
                                                {t('contact.location')}
                                            </p>

                                            <p className="mt-0.5 text-white/75">
                                                {displayLocation}
                                            </p>
                                        </div>
                                    </li>

                                    {/* SUPPORT & LANGUAGES */}
                                    <li className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold backdrop-blur-sm">
                      <Clock className="h-4 w-4" />
                    </span>

                                        <div>
                                            <p className="font-medium text-white/95">
                                                {t('contact.supportHours')}
                                            </p>

                                            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-white/70">
                                                <Globe className="h-3.5 w-3.5 text-gold" />
                                                {t('contact.languages')}
                                            </p>
                                        </div>
                                    </li>

                                </ul>
                            </div>

                            {/* WhatsApp Note */}
                            <div className="mt-8 flex items-start gap-3 rounded-xl border border-gold/25 bg-navy-dark/75 p-4 text-xs leading-relaxed text-white/85 backdrop-blur-md">
                                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold" />

                                <p>{t('contact.whatsappNote')}</p>
                            </div>
                        </div>

                        {/* ================= RIGHT CONTACT FORM ================= */}
                        <div className="lg:col-span-7">

                            <form
                                onSubmit={handleSubmit}
                                className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy/5 sm:p-8"
                                noValidate
                            >
                                <div className="grid gap-5 sm:grid-cols-2">

                                    {/* FULL NAME */}
                                    <div className="sm:col-span-2">
                                        <label
                                            htmlFor="fullName"
                                            className="mb-1.5 block text-sm font-medium text-navy"
                                        >
                                            {t('contact.fullName')} *
                                        </label>

                                        <div className="relative">
                                            <User className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/40" />

                                            <input
                                                id="fullName"
                                                type="text"
                                                value={form.fullName}
                                                onChange={(e) =>
                                                    update('fullName', e.target.value)
                                                }
                                                className={`${fieldClass(errors.fullName)} ps-10`}
                                                placeholder={t('contact.fullName')}
                                            />
                                        </div>

                                        {errors.fullName && (
                                            <p className="mt-1 text-xs text-red-500">
                                                {errors.fullName}
                                            </p>
                                        )}
                                    </div>

                                    {/* EMAIL */}
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="mb-1.5 block text-sm font-medium text-navy"
                                        >
                                            {t('contact.email')} *
                                        </label>

                                        <div className="relative">
                                            <Mail className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/40" />

                                            <input
                                                id="email"
                                                type="email"
                                                value={form.email}
                                                onChange={(e) =>
                                                    update('email', e.target.value)
                                                }
                                                className={`${fieldClass(errors.email)} ps-10`}
                                                placeholder="you@example.com"
                                                dir="ltr"
                                            />
                                        </div>

                                        {errors.email && (
                                            <p className="mt-1 text-xs text-red-500">
                                                {errors.email}
                                            </p>
                                        )}
                                    </div>

                                    {/* PHONE */}
                                    <div>
                                        <label
                                            htmlFor="phone"
                                            className="mb-1.5 block text-sm font-medium text-navy"
                                        >
                                            {t('contact.phone')} *
                                        </label>

                                        <div className="relative">
                                            <Phone className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/40" />

                                            <input
                                                id="phone"
                                                type="tel"
                                                value={form.phone}
                                                onChange={(e) =>
                                                    update('phone', e.target.value)
                                                }
                                                className={`${fieldClass(errors.phone)} ps-10`}
                                                placeholder="+212 6 00 00 00 00"
                                                dir="ltr"
                                            />
                                        </div>

                                        {errors.phone && (
                                            <p className="mt-1 text-xs text-red-500">
                                                {errors.phone}
                                            </p>
                                        )}
                                    </div>

                                    {/* SERVICE */}
                                    <div>
                                        <label
                                            htmlFor="service"
                                            className="mb-1.5 block text-sm font-medium text-navy"
                                        >
                                            {t('contact.service')} *
                                        </label>

                                        <select
                                            id="service"
                                            value={form.service}
                                            onChange={(e) =>
                                                update('service', e.target.value)
                                            }
                                            className={fieldClass(errors.service)}
                                        >
                                            <option value="" disabled>
                                                {t('contact.selectService')}
                                            </option>

                                            {services.map((s) => (
                                                <option key={s.id} value={s.id}>
                                                    {t(`services.${s.id}`)}
                                                </option>
                                            ))}
                                        </select>

                                        {errors.service && (
                                            <p className="mt-1 text-xs text-red-500">
                                                {errors.service}
                                            </p>
                                        )}
                                    </div>

                                    {/* DESTINATION */}
                                    <div>
                                        <label
                                            htmlFor="destination"
                                            className="mb-1.5 block text-sm font-medium text-navy"
                                        >
                                            {t('contact.destination')}
                                        </label>

                                        <select
                                            id="destination"
                                            value={form.destination}
                                            onChange={(e) =>
                                                update('destination', e.target.value)
                                            }
                                            className={fieldClass()}
                                        >
                                            <option value="">
                                                {t('contact.selectDestination')}
                                            </option>

                                            {destinations.map((d) => (
                                                <option key={d.id} value={d.id}>
                                                    {d.name[lang]}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* TRAVEL DATE */}
                                    <div>
                                        <label
                                            htmlFor="travelDate"
                                            className="mb-1.5 block text-sm font-medium text-navy"
                                        >
                                            {t('contact.travelDate')}
                                        </label>

                                        <div className="relative">
                                            <Calendar className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/40" />

                                            <input
                                                id="travelDate"
                                                type="date"
                                                value={form.travelDate}
                                                onChange={(e) =>
                                                    update('travelDate', e.target.value)
                                                }
                                                className={`${fieldClass()} ps-10`}
                                                dir="ltr"
                                            />
                                        </div>
                                    </div>

                                    {/* TRAVELERS */}
                                    <div>
                                        <label
                                            htmlFor="travelers"
                                            className="mb-1.5 block text-sm font-medium text-navy"
                                        >
                                            {t('contact.travelers')}
                                        </label>

                                        <div className="relative">
                                            <Users className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/40" />

                                            <input
                                                id="travelers"
                                                type="number"
                                                min="1"
                                                value={form.travelers}
                                                onChange={(e) =>
                                                    update('travelers', e.target.value)
                                                }
                                                className={`${fieldClass()} ps-10`}
                                            />
                                        </div>
                                    </div>

                                    {/* MESSAGE */}
                                    <div className="sm:col-span-2">
                                        <label
                                            htmlFor="message"
                                            className="mb-1.5 block text-sm font-medium text-navy"
                                        >
                                            {t('contact.message')} *
                                        </label>

                                        <textarea
                                            id="message"
                                            rows={4}
                                            value={form.message}
                                            onChange={(e) =>
                                                update('message', e.target.value)
                                            }
                                            className={fieldClass(errors.message)}
                                            placeholder={t('contact.message')}
                                        />

                                        {errors.message && (
                                            <p className="mt-1 text-xs text-red-500">
                                                {errors.message}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* SUBMIT BUTTON */}
                                <div className="mt-6 flex flex-col items-start gap-3">
                                    <button
                                        type="submit"
                                        className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-navy-dark transition-all duration-300 hover:bg-gold-hover hover:shadow-lg hover:shadow-gold/30"
                                    >
                                        <Send className="h-4 w-4 rtl:rotate-180" />
                                        {t('contact.send')}
                                    </button>
                                </div>
                            </form>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}
