<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bienvenue !</title>
</head>
<body style="margin:0;padding:0;background-color:#f8fafc;font-family:'Segoe UI',Arial,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8fafc;padding:40px 0;">
        <tr>
            <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 4px 24px rgba(0,0,0,0.05);">
                    <!-- Header -->
                    <tr>
                        <td style="background:linear-gradient(135deg,#6366f1 0%,#8b5cf6 100%);padding:44px 40px;text-align:center;">
                            <div style="display:inline-block;background:rgba(255,255,255,0.15);border-radius:50%;padding:14px;margin-bottom:16px;">
                                <span style="font-size:32px;">🎉</span>
                            </div>
                            <h1 style="color:#ffffff;margin:0;font-size:28px;font-weight:800;letter-spacing:-0.5px;">Bienvenue dans l'équipe !</h1>
                            <p style="color:rgba(255,255,255,0.85);margin:10px 0 0;font-size:16px;font-weight:400;">Votre intégration a officiellement commencé</p>
                        </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                        <td style="padding:40px;">
                            <p style="font-size:20px;font-weight:700;color:#0f172a;margin:0 0 12px;">Bonjour {{ $employee->name }},</p>
                            <p style="font-size:15px;line-height:1.7;color:#64748b;margin:0 0 28px;">
                                Nous sommes ravis de vous accueillir au sein de notre entreprise !<br>
                                Votre profil a bien été créé dans notre système d'intégration.
                            </p>

                            <!-- Info Card -->
                            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;margin-bottom:28px;">
                                <tr>
                                    <td style="padding:20px 24px;">
                                        <table width="100%" cellpadding="0" cellspacing="0">
                                            <tr>
                                                <td style="padding:10px 0;border-bottom:1px solid #e2e8f0;">
                                                    <span style="font-size:13px;color:#94a3b8;font-weight:500;">Département</span>
                                                    <span style="float:right;font-size:13px;font-weight:700;color:#0f172a;">{{ $employee->department?->name ?? '—' }}</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding:10px 0;border-bottom:1px solid #e2e8f0;">
                                                    <span style="font-size:13px;color:#94a3b8;font-weight:500;">Contrat</span>
                                                    <span style="float:right;font-size:12px;font-weight:700;color:#6366f1;background:#ede9fe;padding:3px 10px;border-radius:20px;">{{ strtoupper($employee->employment_type ?? '—') }}</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding:10px 0;">
                                                    <span style="font-size:13px;color:#94a3b8;font-weight:500;">Date de début</span>
                                                    <span style="float:right;font-size:13px;font-weight:700;color:#0f172a;">{{ $employee->start_date?->format('d/m/Y') ?? '—' }}</span>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>

                            <!-- Notice -->
                            <table width="100%" cellpadding="0" cellspacing="0" style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;margin-bottom:28px;">
                                <tr>
                                    <td style="padding:16px 20px;">
                                        <p style="font-size:14px;color:#1e40af;margin:0;">
                                            🖥️ <strong>Prochaine étape :</strong> Le service IT prépare actuellement votre poste de travail et votre email professionnel. Vous recevrez un second email dès que tout est prêt avec vos identifiants de connexion.
                                        </p>
                                    </td>
                                </tr>
                            </table>

                            <p style="font-size:15px;line-height:1.7;color:#64748b;margin:0;">
                                Bienvenue et bonne intégration ! 🚀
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
