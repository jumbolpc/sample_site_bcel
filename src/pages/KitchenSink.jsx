import { useState } from 'react';
import Section from '../components/layout/Section';
import PageHero from '../components/layout/PageHero';
import Breadcrumb from '../components/ui/Breadcrumb';
import Button from '../components/ui/Button';
import IconButton from '../components/ui/IconButton';
import Input from '../components/ui/Input';
import Textarea from '../components/ui/Textarea';
import Select from '../components/ui/Select';
import Checkbox from '../components/ui/Checkbox';
import Radio from '../components/ui/Radio';
import Switch from '../components/ui/Switch';
import Badge from '../components/ui/Badge';
import Tag from '../components/ui/Tag';
import Toast from '../components/ui/Toast';
import Tooltip from '../components/ui/Tooltip';
import Tabs from '../components/ui/Tabs';
import Dialog from '../components/ui/Dialog';
import Card from '../components/ui/Card';
import Table from '../components/ui/Table';
import Accordion from '../components/ui/Accordion';
import StatCounter from '../components/ui/StatCounter';
import { Search, Bell } from 'lucide-react';
import styles from './KitchenSink.module.css';

const TONES = ['success', 'warning', 'error', 'info', 'neutral'];

function KitchenSink() {
  const [checked, setChecked] = useState(true);
  const [radioValue, setRadioValue] = useState('a');
  const [switchOn, setSwitchOn] = useState(true);
  const [tab, setTab] = useState('ໜຶ່ງ');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [toastOpen, setToastOpen] = useState(true);
  const [tagVisible, setTagVisible] = useState(true);

  return (
    <main>
      <PageHero title="Kitchen Sink" subtitle="ໜ້າສະແດງທຸກ component ໃນທຸກສະຖານະ — dev only" />

      <Section>
        <Breadcrumb items={[{ label: 'ໜ້າຫຼັກ', to: '/' }, { label: 'Kitchen Sink' }]} />

        <div className={styles.block}>
          <h2 className={styles.blockTitle}>Button</h2>
          {['primary', 'accent', 'secondary', 'ghost'].map((variant) => (
            <div key={variant} className={styles.row}>
              <Button variant={variant} size="sm">
                {variant} sm
              </Button>
              <Button variant={variant} size="md">
                {variant} md
              </Button>
              <Button variant={variant} size="lg">
                {variant} lg
              </Button>
              <Button variant={variant} disabled>
                disabled
              </Button>
            </div>
          ))}
        </div>

        <div className={styles.block}>
          <h2 className={styles.blockTitle}>IconButton</h2>
          <div className={styles.row}>
            <IconButton icon={Search} label="ຄົ້ນຫາ" variant="ghost" />
            <IconButton icon={Bell} label="ແຈ້ງເຕືອນ" variant="solid" />
          </div>
        </div>

        <div className={styles.block}>
          <h2 className={styles.blockTitle}>Form controls</h2>
          <div className={styles.grid}>
            <Input label="ຊື່" placeholder="ປ້ອນຊື່" />
            <Input label="ອີເມວ" placeholder="you@example.com" error="ຮູບແບບອີເມວບໍ່ຖືກຕ້ອງ" />
            <Input label="ເບີໂທ" placeholder="020 xxx xxx" helper="8-12 ຕົວເລກ" />
            <Select label="ຫົວຂໍ້" options={['ສອບຖາມທົ່ວໄປ', 'ຜະລິດຕະພັນ', 'ຮ້ອງທຸກ']} />
          </div>
          <div className={styles.rowSpaced}>
            <Textarea label="ຂໍ້ຄວາມ" placeholder="ພິມຂໍ້ຄວາມ..." />
          </div>
          <div className={styles.row}>
            <Checkbox label="ຍອມຮັບເງື່ອນໄຂ" checked={checked} onChange={setChecked} />
            <Radio label="ຕົວເລືອກ A" checked={radioValue === 'a'} onChange={() => setRadioValue('a')} name="ks-radio" />
            <Radio label="ຕົວເລືອກ B" checked={radioValue === 'b'} onChange={() => setRadioValue('b')} name="ks-radio" />
            <Switch label="ຮັບແຈ້ງເຕືອນ" checked={switchOn} onChange={setSwitchOn} />
          </div>
        </div>

        <div className={styles.block}>
          <h2 className={styles.blockTitle}>Badge / Tag / Tooltip</h2>
          <div className={styles.row}>
            {TONES.map((tone) => (
              <Badge key={tone} tone={tone}>
                {tone}
              </Badge>
            ))}
            {tagVisible && <Tag onRemove={() => setTagVisible(false)}>ລົບໄດ້</Tag>}
            <Tooltip label="ນີ້ແມ່ນ tooltip">
              <Button variant="secondary" size="sm">
                Hover ຂ້ອຍ
              </Button>
            </Tooltip>
          </div>
        </div>

        <div className={styles.block}>
          <h2 className={styles.blockTitle}>Tabs</h2>
          <Tabs tabs={['ໜຶ່ງ', 'ສອງ', 'ສາມ']} active={tab} onChange={setTab} />
          <p className={styles.note}>ແທັບປັດຈຸບັນ: {tab}</p>
        </div>

        <div className={styles.block}>
          <h2 className={styles.blockTitle}>Dialog / Toast</h2>
          <div className={styles.row}>
            <Button onClick={() => setDialogOpen(true)}>ເປີດ Dialog</Button>
            <Button variant="secondary" onClick={() => setToastOpen(true)}>
              ສະແດງ Toast
            </Button>
          </div>
          <Dialog open={dialogOpen} title="ຢືນຢັນລາຍການ" onClose={() => setDialogOpen(false)}>
            <p className={styles.note}>ນີ້ແມ່ນເນື້ອຫາຂອງ Dialog. ກົດ Esc ຫຼືຄລິກນອກເພື່ອປິດ.</p>
          </Dialog>
          {toastOpen && (
            <div className={styles.toastStack}>
              <Toast tone="success" message="ບັນທຶກສຳເລັດແລ້ວ" onClose={() => setToastOpen(false)} />
            </div>
          )}
        </div>

        <div className={styles.block}>
          <h2 className={styles.blockTitle}>Card</h2>
          <div className={styles.grid}>
            <Card>ເນື້ອຫາໃນ Card</Card>
            <Card padding="var(--space-4)">Padding ນ້ອຍກວ່າ</Card>
          </div>
        </div>

        <div className={styles.block}>
          <h2 className={styles.blockTitle}>Table</h2>
          <Table
            caption="ຂໍ້ມູນຕົວຢ່າງເພື່ອການສາທິດ — ບໍ່ແມ່ນອັດຕາຈິງ"
            columns={[
              { key: 'code', label: 'ສະກຸນເງິນ' },
              { key: 'buy', label: 'ຊື້' },
              { key: 'sell', label: 'ຂາຍ' },
            ]}
            rows={[
              { id: 1, code: 'USD', buy: '20,850', sell: '20,950' },
              { id: 2, code: 'THB', buy: '590', sell: '605' },
            ]}
          />
        </div>

        <div className={styles.block}>
          <h2 className={styles.blockTitle}>Accordion</h2>
          <Accordion
            items={[
              { id: 1, question: 'ຄຳຖາມທີ 1?', answer: 'ຄຳຕອບຂອງຄຳຖາມທີ 1' },
              { id: 2, question: 'ຄຳຖາມທີ 2?', answer: 'ຄຳຕອບຂອງຄຳຖາມທີ 2' },
            ]}
          />
        </div>

        <div className={styles.block}>
          <h2 className={styles.blockTitle}>StatCounter</h2>
          <div className={styles.grid}>
            <StatCounter value={30} suffix="+" label="ປີປະສົບການ" />
            <StatCounter value={128} label="ສາຂາ" />
          </div>
        </div>
      </Section>
    </main>
  );
}

export default KitchenSink;
