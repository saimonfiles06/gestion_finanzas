<?php

namespace App\Models;

use Database\Factories\UsuarioFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

#[Fillable(['correo_electronico', 'password', 'preferencia_modo'])]
#[Hidden(['password'])]
class Usuario extends Authenticatable
{
    /** @use HasFactory<UsuarioFactory> */
    use HasApiTokens, HasFactory, Notifiable;

    protected function casts(): array
    {
        return ['password' => 'hashed'];
    }

    public function bancos(): HasMany
    {
        return $this->hasMany(Banco::class, 'user_id');
    }

    public function categorias(): HasMany
    {
        return $this->hasMany(Categoria::class, 'user_id');
    }

    public function registros(): HasMany
    {
        return $this->hasMany(Registro::class, 'user_id');
    }

    public function objetivos(): HasMany
    {
        return $this->hasMany(Objetivo::class, 'user_id');
    }

    public function aportacionesObjetivos(): HasMany
    {
        return $this->hasMany(AportacionObjetivo::class, 'user_id');
    }

    public function inversiones(): HasMany
    {
        return $this->hasMany(Inversion::class, 'user_id');
    }

    public function presupuestos(): HasMany
    {
        return $this->hasMany(Presupuesto::class, 'user_id');
    }
}