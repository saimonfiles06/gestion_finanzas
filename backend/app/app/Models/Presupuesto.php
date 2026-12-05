<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['user_id', 'categoria_id', 'cantidad_limite', 'periodo'])]
class Presupuesto extends Model
{
    protected function casts(): array
    {
        return [
            'cantidad_limite' => 'decimal:2',
        ];
    }

    public function user(): BelongsTo
    {
       return $this->belongsTo(Usuario::class, 'user_id');
    }

    public function categoria(): BelongsTo
    {
        return $this->belongsTo(Categoria::class);
    }
}
?>