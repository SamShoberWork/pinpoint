import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { APP_PATH } from '@pinpoint-fe/constants';
import { HelpCommunity, HelpDocument } from '../../components';

export interface HelpPageProps {}
export const HelpPage = () => {
  const { t } = useTranslation();
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold">Help</h3>
      </div>
      <div
        data-orientation="horizontal"
        role="none"
        className="shrink-0 bg-border h-[1px] w-full"
      ></div>
      <div className="space-y-2">
        <h4 className="font-semibold leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          {t('CONFIGURATION.USERS.REGISTRATION.HELP_SECTION_TITLE')}
        </h4>
        <p className="text-sm text-muted-foreground">
          {t('CONFIGURATION.USERS.REGISTRATION.HELP_INTRO')}{' '}
          <Link
            to={APP_PATH.REGISTER}
            className="font-medium text-primary underline underline-offset-4"
          >
            {t('CONFIGURATION.USERS.REGISTRATION.TITLE')}
          </Link>
          .
        </p>
      </div>
      <div className="space-y-2">
        <h4 className="font-semibold leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          Document & Guide
        </h4>
        <HelpDocument />
      </div>
      <div className="space-y-2">
        <h4 className="font-semibold leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          Community
        </h4>
        <HelpCommunity />
      </div>
    </div>
  );
};
