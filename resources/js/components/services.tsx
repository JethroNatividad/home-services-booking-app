import { Category, Service } from "@/types";
import ServiceBrowser from "./service-browser";

type Props = {
    services: Service[];
    categories: Category[];
};

const Services = ({ services, categories }: Props) => {
    return <ServiceBrowser services={services} categories={categories} />;
};

export default Services;
