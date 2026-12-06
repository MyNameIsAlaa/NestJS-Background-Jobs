import 
{
    IsString,
    IsNotEmpty
}
    from 'class-validator'

export class taskDto{


    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    status: string;

}