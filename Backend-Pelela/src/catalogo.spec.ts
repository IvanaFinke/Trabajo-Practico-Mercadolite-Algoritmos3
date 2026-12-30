import { describe, expect, test } from 'vitest'
import { Catalogo } from './catalogo'

describe('test del producto async/await', () => {
  test('async / await - Se cargan 30 productos al iniciar el catalogo', async () => {
    //Arrange
    const catalogo = new Catalogo()
    //Act
    await catalogo.initialize()
    //Assert
    expect(catalogo.productos.length).toBe(30)
  })

  test('async / await - Se busca un producto en el catalogo', async () => {
    //Arrange
    const catalogo = new Catalogo()
    //Act
    await catalogo.initialize()
    catalogo.busqueda = 'ice cream'
    await catalogo.buscar()
    //Assert
    expect(catalogo.productos.length).toBe(1)
  })

  test('async / await - Se busca un producto en el catalogo, se tiene 1 producto, se borra la búsqueda y se vuelven a tener 30 productos', async () => {
    //Arrange
    const catalogo = new Catalogo()
    //Act
    await catalogo.initialize()
    catalogo.busqueda = 'ice cream'
    await catalogo.buscar()
    //Assert
    expect(catalogo.productos.length).toBe(1)
    //Repito pero simula que borro
    //Act
    catalogo.busqueda = ''
    await catalogo.buscar()
    //Assert
    expect(catalogo.productos.length).toBe(30)
  })
})
