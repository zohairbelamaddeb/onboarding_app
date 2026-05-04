<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Onboarding Terminé !</title>
</head>
<body style="margin:0;padding:0;background-color:#f8fafc;font-family:'Segoe UI',Arial,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8fafc;padding:40px 0;">
        <tr>
            <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 4px 24px rgba(0,0,0,0.05);">
                    <!-- Header -->
                    <tr>
                        <td style="background:linear-gradient(135deg,#10b981 0%,#059669 100%);padding:48px 40px;text-align:center;">
                            <div style="display:inline-block;background:rgba(255,255,255,0.2);border-radius:50%;padding:16px;margin-bottom:16px;">
                                <span style="font-size:36px;">🏆</span>
                            </div>
                            <h1 style="color:#ffffff;margin:0;font-size:28px;font-weight:800;letter-spacing:-0.5px;">Félicitations !</h1>
                            <p style="color:rgba(255,255,255,0.9);margin:10px 0 0;font-size:16px;font-weight:400;">Votre intégration est officiellement terminée</p>
                        </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                        <td style="padding:40px;">
                            <p style="font-size:20px;font-weight:700;color:#0f172a;margin:0 0 16px;">Félicitations, {{ $employee->name }} !</p>
                            <p style="font-size:15px;line-height:1.7;color:#64748b;margin:0 0 28px;">
                                Toutes les étapes de votre processus d'intégration ont été validées avec succès.
                                Vous faites désormais pleinement partie de notre équipe !
                            </p>

                            <!-- Success Banner -->
                            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;margin-bottom:28px;">
                                <tr>
                                    <td style="padding:24px;text-align:center;">
                                        <p style="font-size:14px;font-weight:700;color:#166534;margin:0 0 8px;">✅ Toutes les étapes complétées</p>
                                        <p style="font-size:13px;color:#16a34a;margin:0;">Création du profil • Config IT • Formations • Validation dossier</p>
                                    </td>
                                </tr>
                            </table>

                            <!-- Info Card -->
                            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;margin-bottom:28px;">
                                <tr>
                                    <td style="padding:20px 24px;">
                                        <table width="100%" cellpadding="0" cellspacing="0">
                                            <tr>
                                                <td style="padding:8px 0;border-bottom:1px solid #e2e8f0;">
                                                    <span style="font-size:13px;color:#94a3b8;">Nom complet</span>
                                                    <span style="float:right;font-size:13px;font-weight:700;color:#0f172a;">{{ $employee->name }}</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding:8px 0;border-bottom:1px solid #e2e8f0;">
                                                    <span style="font-size:13px;color:#94a3b8;">Email professionnel</span>
                                                    <span style="float:right;font-size:13px;font-weight:700;color:#0f172a;">{{ $employee->email }}</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding:8px 0;">
                                                    <span style="font-size:13px;color:#94a3b8;">Département</span>
                                                    <span style="float:right;font-size:13px;font-weight:700;color:#0f172a;">{{ $employee->department ?? '—' }}</span>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>

                            <!-- CTA Button -->
                            <table width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                    <td align="center" style="padding:8px 0 28px;">
                                        <a href="{{ config('app.url') }}" style="display:inline-block;background:linear-gradient(135deg,#10b981,#059669);color:#ffffff;text-decoration:none;padding:14px 32px;border-radius:10px;font-weight:700;font-size:15px;">
                                            Accéder à mon espace →
                                        </a>
                                    </td>
                                </tr>
                            </table>

                            <p style="font-size:15px;line-height:1.7;color:#64748b;margin:0;">
                                Bienvenue parmi nous et excellente continuation ! 🌟
                            </p>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="background:#f8fafc;padding:20px 40px;text-align:center;border-top:1px solid #e2e8f0;">
                            <p style="font-size:12px;color:#94a3b8;margin:0;">© {{ date('Y') }} — Système d'Onboarding Interne. Cet email est automatique.</p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
