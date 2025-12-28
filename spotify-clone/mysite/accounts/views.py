import json

from django.contrib.auth import authenticate, login
from django.contrib.auth.models import User
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt


def _get_json_body(request):
    try:
        return json.loads(request.body.decode('utf-8'))
    except Exception:
        return {}

@csrf_exempt
def signup(request):
    if request.method != 'POST':
        return JsonResponse({'success': False, 'error': 'Method not allowed'}, status=405)

    try:
        data = json.loads(request.body.decode('utf-8'))
        email = data.get('email', '').strip()
        password = data.get('password', '').strip()
        name = data.get('name', '').strip()
        username = email  # Use email as username

        if not all([email, password, name]):
            return JsonResponse({'success': False, 'error': 'All fields are required'}, status=400)

        if User.objects.filter(email=email).exists():
            return JsonResponse({'success': False, 'error': 'Email already exists'}, status=400)

        try:
            user = User.objects.create_user(
                username=username,
                email=email,
                first_name=name,
                password=password
            )
            return JsonResponse({
                'success': True,
                'user': {
                    'id': user.id,
                    'email': user.email,
                    'name': user.first_name
                }
            }, status=201)

        except Exception as e:
            print(f"Error creating user: {str(e)}")
            return JsonResponse({'success': False, 'error': 'Error creating user'}, status=500)

    except Exception as e:
        print(f"Unexpected error in signup: {str(e)}")
        return JsonResponse({'success': False, 'error': 'An error occurred during signup'}, status=500)


@csrf_exempt
def login_view(request):
    if request.method != 'POST':
        return JsonResponse({'success': False, 'error': 'Method not allowed'}, status=405)

    try:
        data = json.loads(request.body.decode('utf-8'))
        email = data.get('email', '').strip()
        password = data.get('password', '').strip()

        if not email or not password:
            return JsonResponse({'success': False, 'error': 'Email and password are required'}, status=400)

        # Try to get user by email
        try:
            user = User.objects.get(email=email)
            # Authenticate with the found username
            user = authenticate(request, username=user.username, password=password)
        except User.DoesNotExist:
            return JsonResponse({'success': False, 'error': 'Invalid email or password'}, status=400)

        if user is not None:
            if user.is_active:
                login(request, user)
                return JsonResponse({
                    'success': True,
                    'user': {
                        'id': user.id,
                        'email': user.email,
                        'name': user.first_name or user.email.split('@')[0]
                    }
                })
            else:
                return JsonResponse({'success': False, 'error': 'Account is disabled'}, status=403)
        else:
            return JsonResponse({'success': False, 'error': 'Invalid email or password'}, status=400)

    except Exception as e:
        print(f"Login error: {str(e)}")
        return JsonResponse({'success': False, 'error': 'An error occurred during login'}, status=500)

def me(request):
    if not request.user.is_authenticated:
        return JsonResponse({'detail': 'Not authenticated'}, status=401)

    return JsonResponse(
        {
            'id': request.user.id,
            'username': request.user.username,
            'email': request.user.email,
        }
    )


