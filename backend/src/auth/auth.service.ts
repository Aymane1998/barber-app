import { Injectable } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private userService: UsersService,
    private jwtService: JwtService,
  ) {}
  async register(data: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  }) {
    const existingUser = await this.userService.findByEmail(data.email);
    if (existingUser) throw new Error('User already exists');

    const hashedPassword = await bcrypt.hash(data.password, 10);

    // 1. Créer le user et stocker le résultat
    const newUser = await this.userService.create({
      email: data.email,
      password: hashedPassword,
      firstName: data.firstName,
      lastName: data.lastName,
    });

    // 2. Générer le token avec les données du nouveau user
    const token = this.jwtService.sign({
      id: newUser.id,
      email: newUser.email,
      role: newUser.role,
      firstName: newUser?.firstName,
    });

    // 3. Retourner le token
    return { token };
  }
  async login(email: string, password: string) {
    // 1. Trouver le user EN PREMIER
    const user = await this.userService.findByEmail(email);

    // 2. Vérifier si le user existe
    if (!user) {
      throw new Error('User not found');
    }

    // 3. Seulement après, vérifier le password
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      throw new Error('Invalid password');
    }
    const token = this.jwtService.sign({
      id: user?.id,
      email: user?.email,
      role: user?.role,
      firstName: user?.firstName,
    });
    return { token };
  }
}
