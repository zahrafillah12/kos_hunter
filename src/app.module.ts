import { Module } from '@nestjs/common'
import { AuthModule } from './auth/auth.module'
import { UserModule } from './user/user.module'
import { KosModule } from './kos/kos.module'
import { BookingModule } from './booking/booking.module'
import { CommentModule } from './comment/comment.module'
import { PrismaModule } from './prisma/prisma.module'

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    UserModule,
    KosModule,
    BookingModule,
    CommentModule,
  ],
})
export class AppModule {}