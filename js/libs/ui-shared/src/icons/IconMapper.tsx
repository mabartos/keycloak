import { Icon } from "@patternfly/react-core";
import {
  BitbucketIcon,
  CubeIcon,
  FacebookSquareIcon,
  GithubIcon,
  GitlabIcon,
  GoogleIcon,
  InstagramIcon,
  LinkedinIcon,
  MicrosoftIcon,
  OpenidIcon,
  OpenshiftIcon,
  PaypalIcon,
  StackOverflowIcon,
} from "@patternfly/react-icons";
import { KeycloakIcon, KubernetesIcon } from "./ProviderIcons";

type IconMapperProps = {
  isInline?: boolean;
  icon: string;
};

export const IconMapper = ({ icon, isInline }: IconMapperProps) => {
  const SpecificIcon = getIcon(icon);
  return (
    <Icon isInline={isInline} size={isInline ? undefined : "lg"}>
      <SpecificIcon alt={icon} />
    </Icon>
  );
};

function getIcon(icon: string) {
  switch (icon) {
    case "keycloak-oidc":
      return KeycloakIcon;
    case "oidc":
      return OpenidIcon;
    case "kubernetes":
      return KubernetesIcon;
    case "github":
      return GithubIcon;
    case "facebook":
      return FacebookSquareIcon;
    case "gitlab":
      return GitlabIcon;
    case "google":
      return GoogleIcon;
    case "linkedin":
    case "linkedin-openid-connect":
      return LinkedinIcon;

    case "openshift-v4":
      return OpenshiftIcon;
    case "stackoverflow":
      return StackOverflowIcon;
    case "microsoft":
      return MicrosoftIcon;
    case "bitbucket":
      return BitbucketIcon;
    case "instagram":
      return InstagramIcon;
    case "paypal":
      return PaypalIcon;
    default:
      return CubeIcon;
  }
}
