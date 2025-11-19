import { Button } from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';

// interfaces definem a estrutura/ forma das props que um componente vai aceitar
interface IGoogleButtonProps {
    onClick?: () => void; // unica propriedade
    // ? - significa que ela é opcional
    // () => void - é o tipo de dado da prop
    // void é uma função que não retorna nenhum valor
}

export const GoogleButton = ({ onClick }: IGoogleButtonProps) => { // o elemento ta recebendo a função onClick como prop
    <Button
        variant="outlined"
        fullWidth
        startIcon={<GoogleIcon />}
        onClick={onClick} // o botão recebe a função onClick da prop
        sx={{
            textTransform: "none",
            fontWeight: 500,
            mt: 2,
        }}
    >
        Entrar com o Google
    </Button>
}