<?php

namespace App\Http\Controllers;

use App\Models\Categoria;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class CategoriaController extends Controller
{
    // GET /api/categorias
    public function index(Request $peticion): JsonResponse
    {
        $categorias = $peticion->user()->categorias()->orderBy('nombre')->get();

        return response()->json($categorias->map(fn (Categoria $c) => $this->datosCategoria($c)));
    }

    // POST /api/categorias
    public function store(Request $peticion): JsonResponse
    {
        $datos = $this->validar($peticion);

        $categoria = $peticion->user()->categorias()->create($datos);

        return response()->json($this->datosCategoria($categoria), 201);
    }

    // PUT /api/categorias/{id}
    public function update(Request $peticion, int $id): JsonResponse
    {
        $categoria = $peticion->user()->categorias()->findOrFail($id);
        $datos = $this->validar($peticion, $categoria);

        // El tipo no se puede cambiar si la categoría ya tiene registros
        if ($datos['tipo'] !== $categoria->tipo && $categoria->registros()->exists()) {
            return response()->json([
                'message' => 'No puedes cambiar el tipo de una categoría que tiene registros asociados. Puedes modificar su nombre.',
            ], 422);
        }

        $categoria->update($datos);

        return response()->json($this->datosCategoria($categoria));
    }

    // DELETE /api/categorias/{id}
    public function destroy(Request $peticion, int $id): JsonResponse
    {
        $categoria = $peticion->user()->categorias()->findOrFail($id);

        if ($categoria->registros()->exists()) {
            return response()->json([
                'message' => 'No puedes eliminar una categoría que tiene registros asociados.',
            ], 409);
        }

        $categoria->delete();

        return response()->json(['message' => 'Categoría eliminada.']);
    }

    // Valida nombre y tipo; no permite repetir el mismo nombre y tipo para un usuario
    private function validar(Request $peticion, ?Categoria $categoria = null): array
    {
        $usuarioId = $peticion->user()->id;

        return $peticion->validate(
            [
                'tipo'   => ['required', Rule::in(['ingreso', 'gasto'])],
                'nombre' => [
                    'required', 'string', 'max:100',
                    Rule::unique('categorias', 'nombre')
                        ->where(fn ($consulta) => $consulta
                            ->where('user_id', $usuarioId)
                            ->where('tipo', $peticion->input('tipo')))
                        ->ignore($categoria?->id),
                ],
            ],
            [
                'required'      => 'El campo :attribute es obligatorio.',
                'max'           => 'El nombre no puede superar los :max caracteres.',
                'in'            => 'El tipo de categoría no es válido.',
                'nombre.unique' => 'Ya tienes una categoría con ese nombre y tipo.',
            ],
        );
    }

    private function datosCategoria(Categoria $categoria): array
    {
        return [
            'id'     => $categoria->id,
            'nombre' => $categoria->nombre,
            'tipo'   => $categoria->tipo,
        ];
    }
}