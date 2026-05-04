<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Training extends Model
{
    protected $fillable = [
        'title',
        'description',
        'target_audience',
    ];

    public function employees(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'employee_training')
                    ->withPivot('status')
                    ->withTimestamps();
    }
}
