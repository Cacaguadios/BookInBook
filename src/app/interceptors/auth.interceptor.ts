import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Obtener el token almacenado en LocalStorage
  const token = localStorage.getItem('access_token');

  // Si hay un token, lo agregamos a la cabecera de la solicitud
  const authReq = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  return next(authReq);
};
