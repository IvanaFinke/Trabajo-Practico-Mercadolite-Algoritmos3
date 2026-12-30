import { describe, expect, it } from 'vitest'
import { Producto, Resenia } from './producto'

type DatosProducto = { precio?: number; stock?: number; cantidadMinima?: number }

const nuevoProducto = ({
  precio = 100,
  stock = 50,
  cantidadMinima = 5,
}: DatosProducto = {}): Producto =>
  new Producto(
    1,
    'cartera',
    'mini bag',
    'accesorios',
    precio,
    4.0,
    stock,
    [],
    ['foto.png'],
    'SKU-1',
    cantidadMinima,
    10,
  )

describe('Producto', () => {
  describe('stock', () => {
    it('sin stock si es 0', () => {
      const producto = nuevoProducto({ stock: 0 })
      expect(producto.sinStock).toBe(true)
      expect(producto.hayStock).toBe(false)
    })
  })

  describe('puedePedir', () => {
    it('puede pedir si hay mas stock q la cant q pide', () => {
      const producto = nuevoProducto({ stock: 10 })
      expect(producto.puedePedir(8)).toBe(true)
    })
    it('NO puede pedir mas q el stock disp', () => {
      const producto = nuevoProducto({ stock: 10 })
      expect(producto.puedePedir(11)).toBe(false)
    })

    it('NO puede pedir menos q la cant min', () => {
      const producto = nuevoProducto({ cantidadMinima: 5 })
      expect(producto.puedePedir(4)).toBe(false)
    })
  })
})

describe('Resenia', () => {
  describe('inicial', () => {
    it('letra del autor en mayus', () => {
      const resenia = new Resenia(5, 'Muy buena', '2025-01-01', 'luli')
      expect(resenia.inicial).toBe('L')
    })
  })
})
