import { Link } from 'react-router-dom';
import { FaUserPlus } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import { MainHeader, RegisterUserPage } from '@pinpoint-fe/ui';
import { APP_PATH, IMAGE_PATH } from '@pinpoint-fe/constants';

export interface RegisterProps {}

export const Register = (_props: RegisterProps) => {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="flex h-16 shrink-0 items-center border-b-2 bg-white px-7">
        <Link to={APP_PATH.SERVER_MAP} className="flex items-center gap-2">
          <img src={`${IMAGE_PATH}/logo.png`} alt="" width={116} height={18} />
        </Link>
      </div>
      <MainHeader
        title={
          <div className="flex items-center gap-2">
            <FaUserPlus />
            {t('CONFIGURATION.USERS.REGISTRATION.TITLE')}
          </div>
        }
      >
        <Link
          to={APP_PATH.SERVER_MAP}
          className="ml-auto text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          {t('CONFIGURATION.USERS.REGISTRATION.BACK_TO_SERVER_MAP')}
        </Link>
      </MainHeader>
      <div className="flex-1 overflow-auto px-6 py-6">
        <RegisterUserPage />
      </div>
    </div>
  );
};

export default Register;
