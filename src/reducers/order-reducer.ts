import type { MenuItem, OrderItem } from "../types";


// 1. Las actions definen como las funciones que tiene un CustomHook
// el type es el nombre de la "funcion" y el payload son los parametros que se le pasan a la "funcion"
export type OrderActions = 
{ type: 'add-item', payload: {item: MenuItem}} |
{ type: 'remove-item', payload: {id: MenuItem['id']}} |
{ type: 'place-order'} |
{ type: 'add-tip', payload: {value: number}}

// 2. Se definen los types si estas escribiendo en Typescript
export type OrderState = {
    order: OrderItem[],
    tip: number
}

// 3. Se define el initial state
export const initialState = {
    order: [],
    tip: 0
}


// 4. Creamos el reducer
export const orderReducer = (
    state: OrderState = initialState,
    action: OrderActions
) => {

    if (action.type === 'add-item') {
        
         const itemExist = state.order.find(orderItem => orderItem.id === action.payload.item.id)

         let updateOrder: OrderItem[] = []
        if (itemExist) {
             updateOrder = state.order.map(orderItem => orderItem.id === action.payload.item.id ? {...orderItem, quantity: orderItem.quantity + 1} : orderItem)
            
           
        } else {
            const newItem = { ...action.payload.item, quantity: 1 }
            updateOrder = [...state.order, newItem]
        }

        return {
            ...state,
            order: updateOrder
        }
    }

     if (action.type === 'remove-item') {
         let updateOrder: OrderItem[] = []
         updateOrder = state.order.filter( item => item.id !== action.payload.id)
        
        return {
            ...state,
            order: updateOrder
        }
    }

     if (action.type === 'place-order') {
        return {
            ...state,
            order: [],
            tip: 0
        }
    }

     if (action.type === 'add-tip') {
        const tip = action.payload.value
        return {
            ...state,
            tip
        }
    }

    return state
}