<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\AdminBriefingRegistrationController;
use App\Http\Controllers\AdminUserController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\ContactMessageController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\BriefingRegistrationController;
use App\Http\Controllers\ProgramController;
use App\Http\Controllers\ResultController;
use App\Http\Controllers\TestimonialController;
use Illuminate\Support\Facades\Route;

Route::prefix('auth')->group(function () {
	Route::post('/register', [AuthController::class, 'register']);
	Route::post('/login', [AuthController::class, 'login']);

	Route::middleware('jwt.auth')->group(function () {
		Route::get('/me', [AuthController::class, 'me']);
		Route::put('/me', [AuthController::class, 'updateMe']);
		Route::post('/logout', [AuthController::class, 'logout']);
		Route::post('/refresh', [AuthController::class, 'refresh']);
	});
});

Route::get('/dashboard/overview', [DashboardController::class, 'overview']);

Route::get('/programs', [ProgramController::class, 'index']);
Route::get('/programs/{program:slug}', [ProgramController::class, 'show']);

Route::get('/testimonials', [TestimonialController::class, 'index']);
Route::get('/results', [ResultController::class, 'index']);
Route::get('/results/{result:slug}', [ResultController::class, 'show']);

Route::post('/contact', [ContactController::class, 'store']);

// Public briefing registration (2-step flow)
Route::post('/briefing-registrations', [BriefingRegistrationController::class, 'store']);
Route::get('/briefing-registrations/{briefingRegistration}', [BriefingRegistrationController::class, 'show']);
Route::put('/briefing-registrations/{briefingRegistration}/complete', [BriefingRegistrationController::class, 'complete']);

Route::middleware('jwt.auth')->group(function () {
	Route::get('/admin/users', [AdminUserController::class, 'index']);
	Route::get('/admin/users/{user}', [AdminUserController::class, 'show']);
	Route::put('/admin/users/{user}', [AdminUserController::class, 'update']);
	Route::delete('/admin/users/{user}', [AdminUserController::class, 'destroy']);

	Route::get('/admin/briefing-registrations', [AdminBriefingRegistrationController::class, 'index']);
	Route::get('/admin/briefing-registrations/{briefingRegistration}', [AdminBriefingRegistrationController::class, 'show']);

	Route::get('/admin/contact-messages', [ContactMessageController::class, 'index']);
	Route::get('/admin/contact-messages/unread-count', [ContactMessageController::class, 'unreadCount']);
	Route::get('/admin/contact-messages/{contactMessage}', [ContactMessageController::class, 'show']);
	Route::put('/admin/contact-messages/{contactMessage}/read', [ContactMessageController::class, 'markRead']);
	Route::put('/admin/contact-messages/{contactMessage}/unread', [ContactMessageController::class, 'markUnread']);
	Route::delete('/admin/contact-messages/{contactMessage}', [ContactMessageController::class, 'destroy']);

	Route::post('/programs', [ProgramController::class, 'store']);
	Route::put('/programs/{program}', [ProgramController::class, 'update']);
	Route::delete('/programs/{program}', [ProgramController::class, 'destroy']);

	Route::post('/testimonials', [TestimonialController::class, 'store']);
	Route::put('/testimonials/{testimonial}', [TestimonialController::class, 'update']);
	Route::delete('/testimonials/{testimonial}', [TestimonialController::class, 'destroy']);

	Route::post('/results', [ResultController::class, 'store']);
	Route::put('/results/{result}', [ResultController::class, 'update']);
	Route::delete('/results/{result}', [ResultController::class, 'destroy']);
});
