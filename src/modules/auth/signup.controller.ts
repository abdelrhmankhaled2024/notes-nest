import { SignupService } from './signup.service';
import { Body, Controller, Post } from '@nestjs/common';
import { SignupDto } from './dto/auth.dto';

@Controller('signup')
export class SignupController {

    constructor(private signupService:SignupService) {

    }
    @Post()
    signup(@Body() body:SignupDto){
        return this.signupService.signup(body);
    }
}
