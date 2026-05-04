<?php

namespace App\Mail;

use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class OnboardingCompletedEmail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public readonly User $employee) {}

    public function envelope(): Envelope
    {
        return new Envelope(subject: 'Votre intégration est officiellement terminée !');
    }

    public function content(): Content
    {
        return new Content(view: 'emails.onboarding_completed');
    }
}
