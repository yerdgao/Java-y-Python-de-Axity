import { HttpInterceptorFn } from '@angular/common/http';

// Este ayudante pega el token JWT automáticamente cada vez que pedimos datos al servidor
export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('rentacar_token');

  if (token) {
    const cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(cloned);
  }

  return next(req);
};
