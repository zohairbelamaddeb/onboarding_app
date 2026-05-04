<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Vos Accès Informatiques</title>
</head>
<body style="margin:0;padding:0;background-color:#f8fafc;font-family:'Segoe UI',Arial,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8fafc;padding:40px 0;">
        <tr>
            <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 4px 24px rgba(0,0,0,0.05);">
                    <!-- Header -->
                    <tr>
                        <td style="background:linear-gradient(135deg,#0ea5e9 0%,#6366f1 100%);padding:44px 40px;text-align:center;">
                            <div style="display:inline-block;background:rgba(255,255,255,0.15);border-radius:50%;padding:14px;margin-bottom:16px;">
                                <span style="font-size:32px;">🔐</span>
                            </div>
                            <h1 style="color:#ffffff;margin:0;font-size:26px;font-weight:800;letter-spacing:-0.5px;">Vos Accès Informatiques</h1>
                            <p style="color:rgba(255,255,255,0.85);margin:10px 0 0;font-size:14px;">Configurés par le service IT — Confidentiel</p>
                        </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                        <td style="padding:40px;">
                            <p style="font-size:20px;font-weight:700;color:#0f172a;margin:0 0 12px;">Bonjour {{ $employee->name }},</p>
                            <p style="font-size:15px;line-height:1.7;color:#64748b;margin:0 0 28px;">
                                Le service informatique a préparé tous vos accès. Voici vos identifiants de connexion. Conservez cet email en lieu sûr.
                            </p>

                            <!-- Section : Accès Application -->
                            <p style="font-size:11px;font-weight:800;color:#94a3b8;text-transform:uppercase;letter-spacing:1.5px;margin:0 0 10px;">📧 Accès Application Web</p>
                            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;margin-bottom:24px;">
                                <tr>
                                    <td style="padding:20px 24px;">
                                        <table width="100%" cellpadding="0" cellspacing="0">
                                            <tr>
                                                <td style="padding:8px 0;border-bottom:1px solid #e2e8f0;">
                                                    <span style="font-size:13px;color:#94a3b8;">Email professionnel</span>
                                                    <span style="float:right;font-size:13px;font-weight:700;color:#0f172a;">{{ $employee->email }}</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding:8px 0;">
                                                    <span style="font-size:13px;color:#94a3b8;">Lien de connexion</span>
                                                    <a href="{{ config('app.url') }}" style="float:right;font-size:13px;font-weight:700;color:#6366f1;text-decoration:none;">{{ config('app.url') }}</a>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>

                            <!-- Password Box -->
                            <p style="font-size:11px;font-weight:800;color:#94a3b8;text-transform:uppercase;letter-spacing:1.5px;margin:0 0 10px;">🔑 Mot de passe provisoire</p>
                            <table width="100%" cellpadding="0" cellspacing="0" style="background:#eff6ff;border:2px dashed #bfdbfe;border-radius:12px;margin-bottom:24px;">
                                <tr>
                                    <td style="padding:20px;text-align:center;">
                                        <span style="font-family:monospace;font-size:24px;font-weight:800;color:#1d4ed8;letter-spacing:4px;">{{ $plainPassword }}</span>
                                    </td>
                                </tr>
                            </table>

                            @if($employee->it_equipment)
                            <!-- Section : Poste de Travail -->
                            <p style="font-size:11px;font-weight:800;color:#94a3b8;text-transform:uppercase;letter-spacing:1.5px;margin:0 0 10px;">💻 Accès Poste de Travail</p>
                            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;margin-bottom:24px;">
                                <tr>
                                    <td style="padding:20px 24px;">
                                        <table width="100%" cellpadding="0" cellspacing="0">
                                            @if(isset($employee->it_equipment['pc_type']))
                                            <tr>
                                                <td style="padding:8px 0;border-bottom:1px solid #e2e8f0;">
                                                    <span style="font-size:13px;color:#94a3b8;">Type de PC</span>
                                                    <span style="float:right;font-size:13px;font-weight:700;color:#0f172a;">{{ $employee->it_equipment['pc_type'] }}</span>
                                                </td>
                                            </tr>
                                            @endif
                                            @if(isset($employee->it_equipment['pc_name']))
                                            <tr>
                                                <td style="padding:8px 0;border-bottom:1px solid #e2e8f0;">
                                                    <span style="font-size:13px;color:#94a3b8;">Nom machine</span>
                                                    <span style="float:right;font-size:13px;font-weight:700;color:#0f172a;">{{ $employee->it_equipment['pc_name'] }}</span>
                                                </td>
                                            </tr>
                                            @endif
                                            @if(isset($employee->it_equipment['pc_username']))
                                            <tr>
                                                <td style="padding:8px 0;border-bottom:1px solid #e2e8f0;">
                                                    <span style="font-size:13px;color:#94a3b8;">Identifiant Windows</span>
                                                    <span style="float:right;font-size:13px;font-weight:700;color:#0f172a;font-family:monospace;">{{ $employee->it_equipment['pc_username'] }}</span>
                                                </td>
                                            </tr>
                                            @endif
                                            @if(isset($employee->it_equipment['pc_password']))
                                            <tr>
                                                <td style="padding:8px 0;">
                                                    <span style="font-size:13px;color:#94a3b8;">Mot de passe Windows</span>
                                                    <span style="float:right;font-size:13px;font-weight:700;color:#0f172a;font-family:monospace;">{{ $employee->it_equipment['pc_password'] }}</span>
                                                </td>
                                            </tr>
                                            @endif
                                        </table>
                                    </td>
                                </tr>
                            </table>
                            @endif

                            <!-- Warning -->
                            <table width="100%" cellpadding="0" cellspacing="0" style="background:#fff7ed;border:1px solid #fed7aa;border-radius:12px;">
                                <tr>
                                    <td style="padding:16px 20px;">
                                        <p style="font-size:13px;color:#9a3412;margin:0;">
                                            ⚠️ <strong>Sécurité :</strong> Merci de changer votre mot de passe lors de votre première connexion. Ne partagez jamais ces identifiants.
                                        </p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="background:#f8fafc;padding:20px 40px;text-align:center;border-top:1px solid #e2e8f0;">
                            <p style="font-size:12px;color:#94a3b8;margin:0;">© {{ date('Y') }} — Service Informatique. Cet email est automatique et confidentiel.</p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
