import { SigninDto } from './dto/auth.dto';
import { SigninService } from './signin.service';
import { Body, Controller, Post } from '@nestjs/common';

@Controller('signin')
export class SigninController {
constructor(private signinService:SigninService) {}
@Post()
    signin(@Body() body:SigninDto){
return this.signinService.signin(body);
    }
}
