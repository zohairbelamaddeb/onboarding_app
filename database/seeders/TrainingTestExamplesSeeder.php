<?php

namespace Database\Seeders;

use App\Models\Training;
use Illuminate\Database\Seeder;

class TrainingTestExamplesSeeder extends Seeder
{
    public function run(): void
    {
        // Disable FK checks to allow truncate
        \Illuminate\Support\Facades\DB::statement('SET FOREIGN_KEY_CHECKS=0;');
        Training::truncate();
        
        \Illuminate\Support\Facades\DB::statement('SET FOREIGN_KEY_CHECKS=1;');

        // 1. Video Example (TOUS)
        Training::create([
            'title' => 'Bienvenue chez NexusBoard (Vidéo)',
            'description' => 'Un mot de bienvenue de notre CEO et une présentation de nos locaux.',
            'target_audience' => 'all',
            'content_type' => 'video',
            'content_url' => 'https://www.youtube.com/embed/tO01J-M3g0U', 
            'content_body' => "Regardez cette vidéo attentivement pour comprendre notre vision.\n\nPoints clés :\n- Innovation\n- Collaboration\n- Excellence",
        ]);

        // 2. PDF Example (CDI)
        Training::create([
            'title' => 'Guide de Sécurité Informatique (PDF)',
            'description' => 'Le document officiel détaillant les bonnes pratiques de sécurité.',
            'target_audience' => 'cdi',
            'content_type' => 'pdf',
            'content_url' => 'https://ec-bievres.ac-versailles.fr/IMG/pdf/test_pdf.pdf',
            'content_body' => "Veuillez consulter le PDF ci-contre.\n\nNote : Si le document ne s'affiche pas dans votre navigateur, utilisez le bouton 'Télécharger' pour le lire localement.",
        ]);

        // 3. Chercher Example (STAGIAIRE)
        Training::create([
            'title' => 'Recherche sur le Workspace',
            'description' => 'Apprenez à utiliser vos outils collaboratifs en effectuant une recherche.',
            'target_audience' => 'stagiaire',
            'content_type' => 'link',
            'content_url' => 'https://support.google.com/a/users/answer/9282734',
            'content_body' => "Effectuez une recherche sur le portail support pour apprendre à configurer votre signature mail.",
        ]);

        // 4. Video Example (CDD)
        Training::create([
            'title' => 'Nos Valeurs & Mission (Vidéo)',
            'description' => 'Comprendre l\'ADN de l\'entreprise et nos objectifs à long terme.',
            'target_audience' => 'cdd',
            'content_type' => 'video',
            'content_url' => 'https://www.youtube.com/embed/Bey4XXJAqS8', 
            'content_body' => "Cette vidéo résume ce que nous attendons de chaque collaborateur en termes d'éthique et d'engagement.",
        ]);

        // 5. PDF Example (TOUS)
        Training::create([
            'title' => 'Livret d\'Accueil (PDF)',
            'description' => 'Toutes les informations pratiques sur les bureaux, les horaires et la vie d\'équipe.',
            'target_audience' => 'all',
            'content_type' => 'pdf',
            'content_url' => 'https://ec-bievres.ac-versailles.fr/IMG/pdf/test_pdf.pdf',
            'content_body' => "Ceci est votre compagnon pour vos premières semaines. Consultez-le pour toute question logistique.",
        ]);

        // 6. Chercher Example (CDI)
        Training::create([
            'title' => 'Exploration Portail RH (Chercher)',
            'description' => 'Naviguez sur notre portail pour comprendre comment poser vos congés.',
            'target_audience' => 'cdi',
            'content_type' => 'link',
            'content_url' => 'https://www.wikipedia.org', 
            'content_body' => "Allez sur la section 'Absences' du portail et recherchez la procédure de validation.",
        ]);
    }
}
