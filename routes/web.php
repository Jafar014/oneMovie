<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('home');
})->name('home');

Route::get('/movies/trending', function () {
    return Inertia::render('movie-list', [
        'type' => 'trending',
        'title' => 'Trending Movies',
    ]);
})->name('movies.trending');

Route::get('/movies/top-rated', function () {
    return Inertia::render('movie-list', [
        'type' => 'top-rated',
        'title' => 'Most Viewed',
    ]);
})->name('movies.top-rated');

Route::get('/movies/popular', function () {
    return Inertia::render('movie-list', [
        'type' => 'popular',
        'title' => 'Popular Movies',
    ]);
})->name('movies.popular');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__.'/settings.php';
