let texto= "perpendiculares";

let yaContadas= "";
 for (let i = 0; i < texto.length; i++) {
     
     if (yaContadas.includes(texto[i])) {
         continue;
        }
        let contador =0;
  
  
     for (let j = 0; j < texto.length; j++) {
       if (texto[i]==texto[j]) {
        contador ++;
        }
    }

    console.log("cant de veces aparecen: ",texto[i], contador)
        yaContadas = yaContadas + texto[i]
      
    }