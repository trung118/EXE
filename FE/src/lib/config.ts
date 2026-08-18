const hostname = window.location.hostname;
const port = window.location.port;

export const API_BASE =
    hostname === 'www.duhuong.store' || hostname === 'duhuong.store'
        ? ''
        : hostname === 'localhost' && port === '5173'
            ? 'http://localhost:8080'
            : 'http://duhuong1.ap-southeast-2.elasticbeanstalk.com';