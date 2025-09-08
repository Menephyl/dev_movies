import styled from "styled-components";


export const Container = styled.div`
display: flex;
left: -6.25rem;
  flex-direction: column;
  position: relative;       
  width: 100vw;             
  max-width: 80rem;         
  margin: 0 auto;          
  padding: 3rem 1rem;       
  align-items: center;
  justify-content: flex-start;
  gap: 1rem;
    background: #000;
    padding: 0 1.20rem;
    margin-bottom: 0;
   
    


    h2 {
        color: #ffffff;
        font-size: 1.8rem;
        margin: 3.125rem 970px 1.25rem 1.25rem;

  @media (max-width:600px){
    display: flex;
         font-size: 1rem;
        margin:10px;
        margin-right:12.5rem;
        padding: 0.2rem;
        }

    }
    .swiper-wrapper {
        display: flex;
        

        @media (max-width:600px){
            display: flex;
            width: 100%;
            height: 12.5rem;

     


        }
    }
    .swiper {
        width: 100%; 


        @media (max-width:600) {
           display: flex;
           width: 100%;
           height: 100px;
}
         
    }

    
@media(max-width:600px){
    display: flex;
    margin: 2rem;
    margin: 3rem 5rem;
        
}

.swiper-slide{
    margin: 10px;
}


`